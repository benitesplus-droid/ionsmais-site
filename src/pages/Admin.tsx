import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, LogOut, ArrowLeft, Upload, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Installation {
  id: string;
  title: string;
  description: string;
  location: string;
  volume: string;
  model: string;
  category: string;
  featured: boolean;
  before_image_url: string | null;
  after_image_url: string | null;
  display_order: number;
}

const CATEGORIES = ["Residencial", "Coletiva", "Hotel", "Condomínio", "Academia"];

const emptyForm = {
  title: "",
  description: "",
  location: "",
  volume: "",
  model: "",
  category: "Residencial",
  featured: false,
  display_order: 0,
};

const Admin = () => {
  const { user, isAdmin, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const [installations, setInstallations] = useState<Installation[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [beforeFile, setBeforeFile] = useState<File | null>(null);
  const [afterFile, setAfterFile] = useState<File | null>(null);
  const [beforePreview, setBeforePreview] = useState<string | null>(null);
  const [afterPreview, setAfterPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      navigate("/admin/login");
    }
  }, [user, isAdmin, authLoading, navigate]);

  useEffect(() => {
    if (isAdmin) fetchInstallations();
  }, [isAdmin]);

  const fetchInstallations = async () => {
    const { data, error } = await supabase
      .from("installations")
      .select("*")
      .order("display_order", { ascending: true });
    if (!error && data) setInstallations(data);
    setLoading(false);
  };

  const uploadImage = async (file: File, prefix: string) => {
    const ext = file.name.split(".").pop();
    const path = `${prefix}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage
      .from("installations")
      .upload(path, file, { upsert: true });
    if (error) throw error;
    const { data } = supabase.storage.from("installations").getPublicUrl(path);
    return data.publicUrl;
  };

  const handleFileChange = (type: "before" | "after", file: File | null) => {
    if (!file) return;
    if (type === "before") {
      setBeforeFile(file);
      setBeforePreview(URL.createObjectURL(file));
    } else {
      setAfterFile(file);
      setAfterPreview(URL.createObjectURL(file));
    }
  };

  const openNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setBeforeFile(null);
    setAfterFile(null);
    setBeforePreview(null);
    setAfterPreview(null);
    setDialogOpen(true);
  };

  const openEdit = (inst: Installation) => {
    setEditingId(inst.id);
    setForm({
      title: inst.title,
      description: inst.description,
      location: inst.location,
      volume: inst.volume,
      model: inst.model,
      category: inst.category,
      featured: inst.featured,
      display_order: inst.display_order,
    });
    setBeforeFile(null);
    setAfterFile(null);
    setBeforePreview(inst.before_image_url);
    setAfterPreview(inst.after_image_url);
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      toast.error("Título é obrigatório");
      return;
    }
    setSaving(true);

    try {
      // Check if user is still authenticated
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        toast.error("Sessão expirada. Faça login novamente.");
        navigate("/admin/login");
        return;
      }

      let before_image_url = editingId
        ? installations.find((i) => i.id === editingId)?.before_image_url ?? null
        : null;
      let after_image_url = editingId
        ? installations.find((i) => i.id === editingId)?.after_image_url ?? null
        : null;

      if (beforeFile) {
        console.log("Uploading before image...");
        before_image_url = await uploadImage(beforeFile, "before");
        console.log("Before image uploaded:", before_image_url);
      }
      if (afterFile) {
        console.log("Uploading after image...");
        after_image_url = await uploadImage(afterFile, "after");
        console.log("After image uploaded:", after_image_url);
      }

      const payload = { ...form, before_image_url, after_image_url };
      console.log("Saving installation payload:", JSON.stringify(payload));

      if (editingId) {
        const { error } = await supabase
          .from("installations")
          .update(payload)
          .eq("id", editingId);
        if (error) throw error;
        toast.success("Instalação atualizada!");
      } else {
        const { error } = await supabase.from("installations").insert(payload);
        if (error) throw error;
        toast.success("Instalação criada!");
      }

      setDialogOpen(false);
      fetchInstallations();
    } catch (err: any) {
      console.error("Error saving installation:", err);
      toast.error(err.message || "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir esta instalação?")) return;
    const { error } = await supabase.from("installations").delete().eq("id", id);
    if (error) {
      toast.error("Erro ao excluir");
      return;
    }
    toast.success("Instalação excluída!");
    fetchInstallations();
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <a href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </a>
            <h1 className="font-display text-lg font-bold text-foreground">
              Painel Administrativo
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground hidden sm:block">
              {user?.email}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                signOut();
                navigate("/admin/login");
              }}
            >
              <LogOut className="w-4 h-4 mr-1" /> Sair
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-bold text-foreground">
            Instalações ({installations.length})
          </h2>
          <Button onClick={openNew}>
            <Plus className="w-4 h-4 mr-1" /> Nova Instalação
          </Button>
        </div>

        {installations.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p>Nenhuma instalação cadastrada ainda.</p>
            <Button onClick={openNew} className="mt-4">
              <Plus className="w-4 h-4 mr-1" /> Adicionar primeira instalação
            </Button>
          </div>
        ) : (
          <div className="grid gap-4">
            {installations.map((inst) => (
              <div
                key={inst.id}
                className="bg-card border border-border rounded-xl p-4 flex items-start gap-4"
              >
                {/* Before/After thumbnails */}
                <div className="flex gap-2 shrink-0">
                  {inst.before_image_url && (
                    <img
                      src={inst.before_image_url}
                      alt="Antes"
                      className="w-20 h-14 object-cover rounded-lg border"
                    />
                  )}
                  {inst.after_image_url && (
                    <img
                      src={inst.after_image_url}
                      alt="Depois"
                      className="w-20 h-14 object-cover rounded-lg border"
                    />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground truncate">
                      {inst.title}
                    </h3>
                    {inst.featured && (
                      <span className="bg-accent/20 text-accent text-xs px-2 py-0.5 rounded-full">
                        Destaque
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {inst.location} · {inst.volume} · {inst.model} · {inst.category}
                  </p>
                </div>

                <div className="flex gap-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => openEdit(inst)}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(inst.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Editar Instalação" : "Nova Instalação"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-2">
            <div className="space-y-2">
              <Label>Título *</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Ex: Instalação IonsMais 35 — Sr. Reinaldo"
              />
            </div>

            <div className="space-y-2">
              <Label>Descrição</Label>
              <Textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Descreva o projeto..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Localização</Label>
                <Input
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  placeholder="Garopaba, SC"
                />
              </div>
              <div className="space-y-2">
                <Label>Volume</Label>
                <Input
                  value={form.volume}
                  onChange={(e) => setForm({ ...form, volume: e.target.value })}
                  placeholder="25000L"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Modelo</Label>
                <Input
                  value={form.model}
                  onChange={(e) => setForm({ ...form, model: e.target.value })}
                  placeholder="IonsMais 35"
                />
              </div>
              <div className="space-y-2">
                <Label>Categoria</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) => setForm({ ...form, category: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Switch
                checked={form.featured}
                onCheckedChange={(v) => setForm({ ...form, featured: v })}
              />
              <Label>Destaque</Label>
            </div>

            <div className="space-y-2">
              <Label>Ordem de exibição</Label>
              <Input
                type="number"
                value={form.display_order}
                onChange={(e) =>
                  setForm({ ...form, display_order: parseInt(e.target.value) || 0 })
                }
              />
            </div>

            {/* Image uploads */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Imagem Antes</Label>
                {beforePreview ? (
                  <div className="relative">
                    <img
                      src={beforePreview}
                      alt="Antes"
                      className="w-full h-32 object-cover rounded-lg border"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setBeforeFile(null);
                        setBeforePreview(null);
                      }}
                      className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-accent/50 transition-colors">
                    <Upload className="w-6 h-6 text-muted-foreground mb-1" />
                    <span className="text-xs text-muted-foreground">
                      Selecionar
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileChange("before", e.target.files?.[0] ?? null)
                      }
                    />
                  </label>
                )}
              </div>

              <div className="space-y-2">
                <Label>Imagem Depois</Label>
                {afterPreview ? (
                  <div className="relative">
                    <img
                      src={afterPreview}
                      alt="Depois"
                      className="w-full h-32 object-cover rounded-lg border"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setAfterFile(null);
                        setAfterPreview(null);
                      }}
                      className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-accent/50 transition-colors">
                    <Upload className="w-6 h-6 text-muted-foreground mb-1" />
                    <span className="text-xs text-muted-foreground">
                      Selecionar
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileChange("after", e.target.files?.[0] ?? null)
                      }
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setDialogOpen(false)}
              >
                Cancelar
              </Button>
              <Button className="flex-1" onClick={handleSave} disabled={saving}>
                {saving ? "Salvando..." : editingId ? "Atualizar" : "Criar"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Admin;
