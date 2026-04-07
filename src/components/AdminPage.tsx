import { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';
import type { MediaItem } from '../lib/supabase';
import BrandLogo from './BrandLogo';
import {
  LogOut, Upload, Trash2, Eye, EyeOff, Image, Film,
  CheckCircle2, AlertCircle, Loader2, Play, Star,
} from 'lucide-react';

type Section = 'hero' | 'gallery' | 'specialties';

interface UploadState {
  uploading: boolean;
  error: string | null;
  success: boolean;
}

// ----------------------------------------------------------------
// Login
// ----------------------------------------------------------------
function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError('Credenciais inválidas. Verifique e-mail e senha.');
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#020814] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <BrandLogo layout="stacked" size="md" tone="light" className="mb-5" />
          <h1 className="text-2xl font-serif text-white">Painel Administrativo</h1>
          <p className="brand-eyebrow text-[0.62rem] text-brand-gold mt-3">Sistema de Mídias</p>
        </div>

        <form onSubmit={handleLogin} className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">E-mail</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-brand-gold transition-colors"
                placeholder="admin@exemplo.com"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">Senha</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-brand-gold transition-colors"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && (
            <div className="mt-4 flex items-center gap-2 text-red-400 text-xs bg-red-400/10 rounded-lg p-3">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full bg-brand-gold text-white py-3 rounded-lg text-sm font-medium hover:bg-brand-gold-hover transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------
// Media Card
// ----------------------------------------------------------------
function MediaCard({
  item,
  onDelete,
  onToggleActive,
}: {
  item: MediaItem;
  onDelete: (id: string, path: string) => void;
  onToggleActive: (id: string, active: boolean) => void;
}) {
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm(`Deletar "${item.title}"?`)) return;
    setDeleting(true);
    await onDelete(item.id, item.storage_path);
  }

  return (
    <div
      className={`rounded-xl border overflow-hidden transition-opacity ${
        item.active ? 'border-white/20 bg-white/5' : 'border-white/10 bg-white/[0.02] opacity-50'
      }`}
    >
      <div className="aspect-video bg-gray-900 relative group">
        {item.type === 'image' ? (
          <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
        ) : (
          <>
            <video
              src={item.url}
              className="w-full h-full object-cover"
              muted
              onMouseEnter={e => (e.target as HTMLVideoElement).play()}
              onMouseLeave={e => {
                const v = e.target as HTMLVideoElement;
                v.pause();
                v.currentTime = 0;
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:opacity-0 transition-opacity">
                <Play className="w-4 h-4 text-white ml-0.5" fill="currentColor" />
              </div>
            </div>
          </>
        )}
        <span
          className={`absolute top-2 right-2 text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full text-white ${
            item.type === 'image' ? 'bg-blue-500/80' : 'bg-purple-500/80'
          }`}
        >
          {item.type === 'image' ? 'foto' : 'vídeo'}
        </span>
      </div>

      <div className="p-3">
        <p className="text-sm font-medium text-white truncate">{item.title}</p>
        {item.section === 'specialties' && item.specialty_index !== undefined && (
          <p className="text-xs text-gray-500 mt-0.5">Card {item.specialty_index + 1}</p>
        )}
        <div className="mt-3 flex items-center gap-2">
          <button
            onClick={() => onToggleActive(item.id, !item.active)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              item.active
                ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                : 'bg-white/10 text-gray-400 hover:bg-white/20'
            }`}
          >
            {item.active ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            {item.active ? 'Ativo' : 'Inativo'}
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors disabled:opacity-50"
          >
            {deleting ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Trash2 className="w-3 h-3" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------
// Admin Panel (main)
// ----------------------------------------------------------------
export default function AdminPage() {
  const [session, setSession] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Section>('hero');
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [fetchingMedia, setFetchingMedia] = useState(false);
  const [uploadState, setUploadState] = useState<UploadState>({
    uploading: false,
    error: null,
    success: false,
  });
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadSpecialtyIndex, setUploadSpecialtyIndex] = useState<0 | 1 | 2>(0);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auth listener
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthLoading(false);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);

  // Fetch media when tab changes
  useEffect(() => {
    if (session) fetchMedia();
  }, [session, activeTab]);

  async function fetchMedia() {
    setFetchingMedia(true);
    const { data } = await supabase
      .from('media')
      .select('*')
      .eq('section', activeTab)
      .order('display_order', { ascending: true });
    setMediaItems(data || []);
    setFetchingMedia(false);
  }

  async function handleUpload(file: File) {
    if (!uploadTitle.trim()) {
      setUploadState({ uploading: false, error: 'Informe um título para o arquivo.', success: false });
      return;
    }

    setUploadState({ uploading: true, error: null, success: false });

    const ext = file.name.split('.').pop() ?? 'bin';
    const fileName = `${activeTab}/${Date.now()}.${ext}`;
    const type: 'image' | 'video' = file.type.startsWith('video/') ? 'video' : 'image';

    const { error: storageError } = await supabase.storage
      .from('media')
      .upload(fileName, file, { contentType: file.type, upsert: false });

    if (storageError) {
      setUploadState({ uploading: false, error: 'Erro no upload: ' + storageError.message, success: false });
      return;
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from('media').getPublicUrl(fileName);

    const insertData: Partial<MediaItem> & { section: Section } = {
      title: uploadTitle.trim(),
      type,
      url: publicUrl,
      storage_path: fileName,
      section: activeTab,
      display_order: mediaItems.length,
      active: true,
      ...(activeTab === 'specialties' ? { specialty_index: uploadSpecialtyIndex } : {}),
    };

    const { error: dbError } = await supabase.from('media').insert(insertData);

    if (dbError) {
      await supabase.storage.from('media').remove([fileName]);
      setUploadState({ uploading: false, error: 'Erro ao salvar: ' + dbError.message, success: false });
      return;
    }

    setUploadState({ uploading: false, error: null, success: true });
    setUploadTitle('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    fetchMedia();
    setTimeout(() => setUploadState(s => ({ ...s, success: false })), 3000);
  }

  async function handleDelete(id: string, storagePath: string) {
    await supabase.storage.from('media').remove([storagePath]);
    await supabase.from('media').delete().eq('id', id);
    setMediaItems(items => items.filter(i => i.id !== id));
  }

  async function handleToggleActive(id: string, active: boolean) {
    await supabase.from('media').update({ active }).eq('id', id);
    setMediaItems(items => items.map(i => (i.id === id ? { ...i, active } : i)));
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleUpload(file);
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleUpload(file);
  }

  // ── loading / not authenticated ─────────────────────────────
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#020814] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-brand-gold animate-spin" />
      </div>
    );
  }
  if (!session) return <LoginForm />;

  // ── tab config ───────────────────────────────────────────────
  const tabs: { key: Section; label: string; icon: React.ReactNode; desc: string; accept: string }[] = [
    {
      key: 'hero',
      label: 'Hero',
      icon: <Image className="w-4 h-4" />,
      desc: 'Imagem principal do topo da página',
      accept: 'image/jpeg,image/png,image/webp',
    },
    {
      key: 'gallery',
      label: 'Galeria',
      icon: <Film className="w-4 h-4" />,
      desc: 'Fotos e vídeos exibidos na galeria de resultados',
      accept: 'image/jpeg,image/png,image/webp,video/mp4,video/webm',
    },
    {
      key: 'specialties',
      label: 'Especialidades',
      icon: <Star className="w-4 h-4" />,
      desc: 'Imagens dos cards de especialidades',
      accept: 'image/jpeg,image/png,image/webp',
    },
  ];
  const currentTab = tabs.find(t => t.key === activeTab)!;

  return (
    <div className="min-h-screen bg-[#020814] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#020814]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" tone="light" />
            <p className="brand-eyebrow hidden lg:block text-[0.56rem] text-brand-gold">Painel Admin</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 hidden sm:block">{session.user.email}</span>
            <button
              onClick={() => supabase.auth.signOut()}
              className="flex items-center gap-2 text-xs text-gray-300 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-white/5 border border-white/10 p-1 rounded-xl w-fit">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-brand-gold text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Upload Panel */}
          <div className="lg:col-span-1 bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-white mb-1">Fazer Upload</h2>
            <p className="text-xs text-gray-400 mb-5">{currentTab.desc}</p>

            <div className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs text-gray-400 mb-1.5">Título *</label>
                <input
                  type="text"
                  value={uploadTitle}
                  onChange={e => setUploadTitle(e.target.value)}
                  placeholder="Ex: Resultado implante - paciente João"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-gold transition-colors"
                />
              </div>

              {/* Specialty index */}
              {activeTab === 'specialties' && (
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Card de Especialidade</label>
                  <select
                    value={uploadSpecialtyIndex}
                    onChange={e => setUploadSpecialtyIndex(Number(e.target.value) as 0 | 1 | 2)}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors"
                  >
                    <option value={0}>Card 1 – Implantes Dentários</option>
                    <option value={1}>Card 2 – Protocolo Fixo</option>
                    <option value={2}>Card 3 – Estética Dental</option>
                  </select>
                </div>
              )}

              {/* Drop zone */}
              <div
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                  dragOver
                    ? 'border-brand-gold bg-brand-gold/10'
                    : 'border-white/20 hover:border-white/40 bg-white/[0.02]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept={currentTab.accept}
                  onChange={onFileChange}
                  className="hidden"
                />
                {uploadState.uploading ? (
                  <div className="flex flex-col items-center gap-2">
                    <Loader2 className="w-8 h-8 text-brand-gold animate-spin" />
                    <p className="text-sm text-gray-300">Enviando...</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <Upload className="w-8 h-8 text-gray-500" />
                    <p className="text-sm text-gray-300">Clique ou arraste o arquivo</p>
                    <p className="text-xs text-gray-600">
                      {activeTab === 'gallery'
                        ? 'JPG · PNG · WEBP · MP4 · WEBM — máx. 50 MB'
                        : 'JPG · PNG · WEBP — máx. 50 MB'}
                    </p>
                  </div>
                )}
              </div>

              {/* Feedback */}
              {uploadState.error && (
                <div className="flex items-start gap-2 text-red-400 text-xs bg-red-400/10 rounded-lg p-3">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{uploadState.error}</span>
                </div>
              )}
              {uploadState.success && (
                <div className="flex items-center gap-2 text-green-400 text-xs bg-green-400/10 rounded-lg p-3">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Upload realizado com sucesso!</span>
                </div>
              )}
            </div>
          </div>

          {/* Media grid */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-white">
                Arquivos — {currentTab.label}
              </h2>
              <span className="text-xs text-gray-500">
                {mediaItems.length} {mediaItems.length === 1 ? 'item' : 'itens'}
              </span>
            </div>

            {fetchingMedia ? (
              <div className="flex items-center justify-center h-48">
                <Loader2 className="w-6 h-6 text-brand-gold animate-spin" />
              </div>
            ) : mediaItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 border border-dashed border-white/10 rounded-2xl">
                <Upload className="w-8 h-8 text-gray-600 mb-2" />
                <p className="text-sm text-gray-500">Nenhum arquivo ainda</p>
                <p className="text-xs text-gray-600 mt-1">Faça upload no painel ao lado</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {mediaItems.map(item => (
                  <MediaCard
                    key={item.id}
                    item={item}
                    onDelete={handleDelete}
                    onToggleActive={handleToggleActive}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
