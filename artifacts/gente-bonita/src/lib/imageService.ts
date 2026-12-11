import { useState, useEffect } from 'react';
import { getSupabaseClient, SUPABASE_CONFIG_EVENT } from './supabaseClient';

export type SiteImageKey =
  | 'logo_gold'
  | 'logo_white'
  | 'hero_ludmila'
  | 'cursos_teaser'
  | 'about_1'
  | 'about_2'
  | 'cursos_hero'
  | 'cursos_mesa'
  | 'cursos_bio'
  | 'service_icon_alongamento'
  | 'service_icon_manutencao'
  | 'service_icon_banho_gel'
  | 'service_icon_manicure_pedicure'
  | 'service_icon_spa_pes'
  | 'service_icon_argiloterapia'
  | `service_detail_${string}`;

export type SiteImageMeta = {
  key: SiteImageKey;
  section: string;
  label: string;
  description: string;
  defaultSrc: string;
  recommendedRatio: string;
};

export const SITE_IMAGES_REGISTRY: SiteImageMeta[] = [
  // IDENTIDADE VISUAL
  {
    key: 'logo_gold',
    section: 'Identidade Visual & Cabeçalho',
    label: 'Logo Principal Dourada',
    description: 'Aparece no menu superior fixo de todas as páginas do site (fundo claro).',
    defaultSrc: '/images/logo-gold-cropped.png',
    recommendedRatio: 'Horizontal / Transparente (PNG)',
  },
  {
    key: 'logo_white',
    section: 'Identidade Visual & Cabeçalho',
    label: 'Logo Branca do Rodapé',
    description: 'Aparece no rodapé dourado com fundo escuro de todas as páginas.',
    defaultSrc: '/images/logo-white-cropped.png',
    recommendedRatio: 'Horizontal / Transparente em Branco (PNG)',
  },

  // ÍCONES / FOTOS DOS CARDS DE SERVIÇOS
  {
    key: 'service_icon_alongamento',
    section: 'Cards de Serviços (Fotos / Ícones Redondos)',
    label: 'Card 1: Alongamento em Fibra',
    description: 'Foto ou ícone redondo que aparece no topo do card de Alongamento em Fibra.',
    defaultSrc: '',
    recommendedRatio: 'Foto Quadrada ou Redonda (1:1)',
  },
  {
    key: 'service_icon_manutencao',
    section: 'Cards de Serviços (Fotos / Ícones Redondos)',
    label: 'Card 2: Manutenção de Fibra',
    description: 'Foto ou ícone redondo que aparece no topo do card de Manutenção de Fibra.',
    defaultSrc: '',
    recommendedRatio: 'Foto Quadrada ou Redonda (1:1)',
  },
  {
    key: 'service_icon_banho_gel',
    section: 'Cards de Serviços (Fotos / Ícones Redondos)',
    label: 'Card 3: Banho de Gel',
    description: 'Foto ou ícone redondo que aparece no topo do card de Banho de Gel.',
    defaultSrc: '',
    recommendedRatio: 'Foto Quadrada ou Redonda (1:1)',
  },
  {
    key: 'service_icon_manicure_pedicure',
    section: 'Cards de Serviços (Fotos / Ícones Redondos)',
    label: 'Card 4: Manicure & Pedicure',
    description: 'Foto ou ícone redondo que aparece no topo do card de Manicure & Pedicure.',
    defaultSrc: '',
    recommendedRatio: 'Foto Quadrada ou Redonda (1:1)',
  },
  {
    key: 'service_icon_spa_pes',
    section: 'Cards de Serviços (Fotos / Ícones Redondos)',
    label: 'Card 5: Spa dos Pés',
    description: 'Foto ou ícone redondo que aparece no topo do card de Spa dos Pés.',
    defaultSrc: '',
    recommendedRatio: 'Foto Quadrada ou Redonda (1:1)',
  },
  {
    key: 'service_icon_argiloterapia',
    section: 'Cards de Serviços (Fotos / Ícones Redondos)',
    label: 'Card 6: Argiloterapia & Óleos',
    description: 'Foto ou ícone redondo que aparece no topo do card de Argiloterapia & Óleos.',
    defaultSrc: '',
    recommendedRatio: 'Foto Quadrada ou Redonda (1:1)',
  },

  // PÁGINA INICIAL (HOME)
  {
    key: 'hero_ludmila',
    section: 'Página Inicial (Início / Hero)',
    label: 'Foto Principal da Hero (Moldura Arqueada)',
    description: 'A foto principal de Ludmila Ribeiro que fica no arco elegante logo na abertura do site.',
    defaultSrc: '/images/ludmila-hero.jpg',
    recommendedRatio: 'Vertical (Proporção 3:4 recomendada)',
  },
  {
    key: 'cursos_teaser',
    section: 'Página Inicial (Seção Cursos / Mentoria)',
    label: 'Foto da Seção de Cursos na Home',
    description: 'Foto que aparece no card da seção "Educação & Mentoria Profissional" na página inicial, ao lado dos cursos em destaque. É independente da foto da Hero.',
    defaultSrc: '/images/ludmila-hero.jpg',
    recommendedRatio: 'Vertical (Proporção 4:5 recomendada)',
  },
  {
    key: 'about_1',
    section: 'Página Inicial (Seção "O Studio")',
    label: 'Foto de Atendimento na Mesa',
    description: 'Foto do atendimento, cuidado das unhas e esmaltação na seção "O Espaço & Excelência".',
    defaultSrc: '/images/ludmila-esmalte.jpg',
    recommendedRatio: 'Horizontal ou Quadrada (Proporção 4:3)',
  },
  {
    key: 'about_2',
    section: 'Página Inicial (Seção "O Studio")',
    label: 'Foto de Biossegurança e Esterilização',
    description: 'Foto dos materiais cirúrgicos esterilizados e instrumentais de biossegurança.',
    defaultSrc: '/images/biosseguranca.jpg',
    recommendedRatio: 'Horizontal ou Quadrada (Proporção 4:3)',
  },

  // PÁGINA DE CURSOS (/cursos)
  {
    key: 'cursos_hero',
    section: 'Página de Cursos Profissionais (/cursos)',
    label: 'Foto de Destaque da Mentora',
    description: 'Aparece na abertura da página de cursos no arco de apresentação da instrutora.',
    defaultSrc: '/images/ludmila-hero.jpg',
    recommendedRatio: 'Vertical (Proporção 3:4)',
  },
  {
    key: 'cursos_mesa',
    section: 'Página de Cursos Profissionais (/cursos)',
    label: 'Foto da Galeria: Técnica em Mesa',
    description: 'Foto que ilustra a prática dos cursos e postura de mesa na galeria de estrutura.',
    defaultSrc: '/images/ludmila-esmalte.jpg',
    recommendedRatio: 'Retangular (Proporção 4:3 ou 16:9)',
  },
  {
    key: 'cursos_bio',
    section: 'Página de Cursos Profissionais (/cursos)',
    label: 'Foto da Galeria: Biossegurança nos Cursos',
    description: 'Foto demonstrando autoclave, materiais esterilizados e conformidade médica.',
    defaultSrc: '/images/biosseguranca.jpg',
    recommendedRatio: 'Retangular (Proporção 4:3 ou 16:9)',
  },
];

const STORAGE_PREFIX = 'studio_custom_img_';
const GALLERY_STORAGE_KEY = 'studio_about_gallery_v1';
const GALLERY_IDB_KEY = '__gallery_items__';
const SUPABASE_BUCKET = 'studio-media';
const EVENT_NAME = 'studio-images-changed';
const GALLERY_EVENT_NAME = 'studio-gallery-changed';

export type AboutGalleryItem = {
  id: string;
  url: string;
  caption: string;
};

export const DEFAULT_ABOUT_GALLERY: AboutGalleryItem[] = [
  {
    id: 'about-default-1',
    url: '/images/ludmila-esmalte.jpg',
    caption: 'Atendimento exclusivo e esmaltação em gel de alta precisão',
  },
  {
    id: 'about-default-2',
    url: '/images/biosseguranca.jpg',
    caption: 'Biossegurança rigorosa com materiais esterilizados em autoclave',
  },
  {
    id: 'about-default-3',
    url: '/images/ludmila-hero.jpg',
    caption: 'Ambiente acolhedor e atendimento humanizado',
  },
];

let galleryMemoryCache: AboutGalleryItem[] | null = null;

function persistGalleryLocally(items: AboutGalleryItem[]): void {
  galleryMemoryCache = items;
  idbSet(GALLERY_IDB_KEY, JSON.stringify(items));
  try {
    localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(items));
  } catch (quotaErr) {
    console.warn('Aviso: localStorage sem espaço para galeria, mantido no IndexedDB:', quotaErr);
  }
  window.dispatchEvent(new CustomEvent(GALLERY_EVENT_NAME, { detail: items }));
}

export function getAboutGallery(): AboutGalleryItem[] {
  if (galleryMemoryCache && galleryMemoryCache.length > 0) {
    return galleryMemoryCache;
  }
  try {
    const raw = localStorage.getItem(GALLERY_STORAGE_KEY);
    if (!raw) return DEFAULT_ABOUT_GALLERY;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      galleryMemoryCache = parsed;
      return parsed;
    }
    return DEFAULT_ABOUT_GALLERY;
  } catch {
    return DEFAULT_ABOUT_GALLERY;
  }
}

export async function saveAboutGallery(items: AboutGalleryItem[]): Promise<void> {
  try {
    persistGalleryLocally(items);
    const client = getSupabaseClient();
    if (client) {
      const rows = items.map((item, idx) => ({
        id: item.id,
        url: item.url,
        caption: item.caption || '',
        sort_order: idx,
      }));
      const { error } = await client.from('about_gallery').upsert(rows);
      if (error) {
        console.warn('Erro ao sincronizar galeria com Supabase:', error.message);
      }
    }
  } catch (e) {
    console.error('Erro ao salvar galeria:', e);
  }
}

export async function addAboutGalleryImage(url: string, caption = ''): Promise<AboutGalleryItem[]> {
  const current = getAboutGallery();
  const id = `gallery-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const finalCaption = caption || 'Foto do Studio Ludmila Ribeiro';

  let finalUrl = url;
  if (url.startsWith('data:')) {
    const uploadedUrl = await uploadDataUrlToSupabase(url, `gallery/${id}`);
    if (uploadedUrl) {
      finalUrl = uploadedUrl;
    }
  }

  const newItem: AboutGalleryItem = {
    id,
    url: finalUrl,
    caption: finalCaption,
  };
  const updated = [...current, newItem];
  await saveAboutGallery(updated);
  return updated;
}

export async function removeAboutGalleryImage(id: string): Promise<AboutGalleryItem[]> {
  const current = getAboutGallery();
  const updated = current.filter((item) => item.id !== id);
  const final = updated.length > 0 ? updated : DEFAULT_ABOUT_GALLERY;
  persistGalleryLocally(final);

  const client = getSupabaseClient();
  if (client) {
    try {
      await client.from('about_gallery').delete().eq('id', id);
      if (updated.length === 0) {
        await saveAboutGallery(DEFAULT_ABOUT_GALLERY);
      }
    } catch (e) {
      console.warn('Erro ao remover item da galeria no Supabase:', e);
    }
  }
  return final;
}

export async function resetAboutGallery(): Promise<AboutGalleryItem[]> {
  try {
    galleryMemoryCache = null;
    await idbDelete(GALLERY_IDB_KEY);
    localStorage.removeItem(GALLERY_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(GALLERY_EVENT_NAME, { detail: DEFAULT_ABOUT_GALLERY }));

    const client = getSupabaseClient();
    if (client) {
      await client.from('about_gallery').delete().neq('id', '');
    }
  } catch (e) {
    console.error(e);
  }
  return DEFAULT_ABOUT_GALLERY;
}

export function useAboutGallery(): AboutGalleryItem[] {
  const [gallery, setGallery] = useState<AboutGalleryItem[]>(getAboutGallery);

  useEffect(() => {
    function handleUpdate(e: any) {
      if (e.detail) {
        setGallery(e.detail);
      } else {
        setGallery(getAboutGallery());
      }
    }
    window.addEventListener(GALLERY_EVENT_NAME, handleUpdate);
    return () => window.removeEventListener(GALLERY_EVENT_NAME, handleUpdate);
  }, []);

  return gallery;
}

// -------------------------------------------------------------
// ARMAZENAMENTO RESILIENTE (IndexedDB + Memória + LocalStorage)
// Suporta centenas de megabytes sem estourar cota do navegador
// -------------------------------------------------------------
const IDB_NAME = 'StudioLudmilaDB_v2';
const IDB_STORE = 'custom_images';
const IDB_VERSION = 1;

let dbPromise: Promise<IDBDatabase> | null = null;

function getIDB(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      if (typeof window === 'undefined' || !window.indexedDB) {
        return reject(new Error('IndexedDB indisponível'));
      }
      try {
        const req = window.indexedDB.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      } catch (err) {
        reject(err);
      }
    });
  }
  return dbPromise;
}

async function idbSet(key: string, val: string): Promise<void> {
  try {
    const db = await getIDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      const req = store.put(val, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (e) {
    console.warn('Aviso IndexedDB set:', e);
  }
}

async function idbGet(key: string): Promise<string | null> {
  try {
    const db = await getIDB();
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function idbDelete(key: string): Promise<void> {
  try {
    const db = await getIDB();
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}

async function idbGetAll(): Promise<Record<string, string>> {
  try {
    const db = await getIDB();
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.openCursor();
      const results: Record<string, string> = {};
      req.onsuccess = () => {
        const cursor = req.result;
        if (cursor) {
          results[cursor.key as string] = cursor.value;
          cursor.continue();
        } else {
          resolve(results);
        }
      };
      req.onerror = () => resolve({});
    });
  } catch {
    return {};
  }
}

const memoryCache = new Map<string, string>();

// Carrega imediatamente do localStorage de forma síncrona
if (typeof window !== 'undefined' && window.localStorage) {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX)) {
        const imageKey = k.slice(STORAGE_PREFIX.length);
        const val = localStorage.getItem(k);
        if (val) {
          memoryCache.set(imageKey, val);
          // Otimiza em background se for item antigo muito pesado (> 300KB)
          if (val.length > 300 * 1024) {
            setTimeout(() => autoCompressStoredImage(imageKey as SiteImageKey, val), 600);
          }
        }
      }
    }
  } catch (e) {
    console.warn('Erro ao ler localStorage inicial:', e);
  }
}

// Converte DataURL (base64 ou utf8) para Blob para upload no Supabase Storage
function dataUrlToBlob(dataUrl: string): { blob: Blob; ext: string } | null {
  try {
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx === -1) return null;
    const header = dataUrl.slice(0, commaIdx);
    const body = dataUrl.slice(commaIdx + 1);
    const mimeMatch = header.match(/data:([^;]+)/i);
    const mime = mimeMatch ? mimeMatch[1].toLowerCase() : 'image/jpeg';

    let ext = 'jpg';
    if (mime.includes('png')) ext = 'png';
    else if (mime.includes('webp')) ext = 'webp';
    else if (mime.includes('svg')) ext = 'svg';
    else if (mime.includes('gif')) ext = 'gif';
    else if (mime.includes('icon') || mime.includes('ico')) ext = 'ico';

    if (header.includes(';base64')) {
      const binary = atob(body);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      return { blob: new Blob([bytes], { type: mime }), ext };
    }

    const decoded = decodeURIComponent(body);
    return { blob: new Blob([decoded], { type: mime }), ext };
  } catch (e) {
    console.warn('Erro ao converter DataURL para Blob:', e);
    return null;
  }
}

async function uploadDataUrlToSupabase(dataUrl: string, pathWithoutExt: string): Promise<string | null> {
  const client = getSupabaseClient();
  if (!client || !dataUrl.startsWith('data:')) return null;

  const parsed = dataUrlToBlob(dataUrl);
  if (!parsed) return null;

  const fullPath = `${pathWithoutExt}-${Date.now()}.${parsed.ext}`;
  try {
    const { error: uploadError } = await client.storage
      .from(SUPABASE_BUCKET)
      .upload(fullPath, parsed.blob, {
        upsert: true,
        contentType: parsed.blob.type,
        cacheControl: '3600',
      });

    if (uploadError) {
      console.warn('Falha no upload para Supabase Storage:', uploadError.message);
      return null;
    }

    const { data } = client.storage.from(SUPABASE_BUCKET).getPublicUrl(fullPath);
    return data?.publicUrl || null;
  } catch (e) {
    console.warn('Erro inesperado no upload para Supabase Storage:', e);
    return null;
  }
}

export async function syncImagesFromSupabase(): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;

  try {
    const { data: imageRows, error: imgError } = await client
      .from('site_images')
      .select('key, url');

    if (!imgError && Array.isArray(imageRows)) {
      let changed = false;
      for (const row of imageRows) {
        if (row?.key && row?.url && memoryCache.get(row.key) !== row.url) {
          memoryCache.set(row.key, row.url);
          idbSet(row.key, row.url);
          try {
            localStorage.setItem(STORAGE_PREFIX + row.key, row.url);
          } catch {
            // ignore quota
          }
          changed = true;
        }
      }
      if (changed) {
        window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: null }));
      }
    }
  } catch (e) {
    console.warn('Erro ao sincronizar imagens do Supabase:', e);
  }

  try {
    const { data: galleryRows, error: galError } = await client
      .from('about_gallery')
      .select('id, url, caption, sort_order')
      .order('sort_order', { ascending: true });

    if (!galError && Array.isArray(galleryRows) && galleryRows.length > 0) {
      const mapped: AboutGalleryItem[] = galleryRows.map((row: any) => ({
        id: row.id,
        url: row.url,
        caption: row.caption || '',
      }));
      persistGalleryLocally(mapped);
    }
  } catch (e) {
    console.warn('Erro ao sincronizar galeria do Supabase:', e);
  }
}

// Sincroniza com o IndexedDB de forma assíncrona (sem misturar a chave da galeria)
if (typeof window !== 'undefined') {
  idbGetAll().then((items) => {
    let hasChanges = false;
    for (const [key, val] of Object.entries(items)) {
      if (key === GALLERY_IDB_KEY) {
        try {
          const parsedGallery = JSON.parse(val);
          if (Array.isArray(parsedGallery) && parsedGallery.length > 0) {
            const currentLocal = localStorage.getItem(GALLERY_STORAGE_KEY);
            if (!currentLocal) {
              persistGalleryLocally(parsedGallery);
            } else {
              galleryMemoryCache = parsedGallery;
              window.dispatchEvent(new CustomEvent(GALLERY_EVENT_NAME, { detail: parsedGallery }));
            }
          }
        } catch {
          // ignore
        }
        continue;
      }

      if (val && !memoryCache.has(key)) {
        memoryCache.set(key, val);
        try {
          localStorage.setItem(STORAGE_PREFIX + key, val);
        } catch {
          // ignore quota
        }
        hasChanges = true;
      }
    }

    // Limpa eventual lixo antigo gravado por versões anteriores
    try {
      localStorage.removeItem(STORAGE_PREFIX + GALLERY_IDB_KEY);
    } catch {
      // ignore
    }

    // Também garante que tudo do localStorage esteja salvo no IndexedDB
    for (const [key, val] of memoryCache.entries()) {
      if (!items[key]) {
        idbSet(key, val);
      }
    }
    if (hasChanges) {
      window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: null }));
    }
  }).catch(() => {});

  // Sincroniza imagens e galeria com o Supabase ao iniciar e ao alterar configurações
  syncImagesFromSupabase();
  window.addEventListener(SUPABASE_CONFIG_EVENT, () => {
    syncImagesFromSupabase();
  });
}

// Auto-compressor inteligente para recuperar espaço caso existam fotos gigantes gravadas anteriormente
function autoCompressStoredImage(key: SiteImageKey, largeDataUrl: string) {
  if (typeof window === 'undefined' || !largeDataUrl.startsWith('data:image')) return;
  const img = new Image();
  img.onload = () => {
    try {
      const isIcon = key.startsWith('service_icon_');
      const maxDim = isIcon ? 512 : 1200;
      let width = img.width;
      let height = img.height;
      if (width <= maxDim && height <= maxDim && largeDataUrl.length < 200 * 1024) return;

      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, width);
      canvas.height = Math.max(1, height);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, width, height);

      const isPng = largeDataUrl.startsWith('data:image/png');
      let compressed = isPng ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.85);
      if (compressed.length > 300 * 1024) {
        try {
          const webp = canvas.toDataURL('image/webp', 0.88);
          if (webp && webp.startsWith('data:image/webp')) compressed = webp;
        } catch {}
      }

      if (compressed.length < largeDataUrl.length) {
        memoryCache.set(key, compressed);
        idbSet(key, compressed);
        try {
          localStorage.setItem(STORAGE_PREFIX + key, compressed);
        } catch {}
        window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { key, dataUrl: compressed } }));
      }
    } catch {}
  };
  img.src = largeDataUrl;
}

export function getCustomImage(key: SiteImageKey, defaultSrc: string): string {
  try {
    const cached = memoryCache.get(key);
    if (cached) return cached;
    if (typeof localStorage !== 'undefined') {
      const custom = localStorage.getItem(STORAGE_PREFIX + key);
      if (custom) {
        memoryCache.set(key, custom);
        return custom;
      }
    }
    return defaultSrc;
  } catch {
    return defaultSrc;
  }
}

function persistCustomImageLocally(key: SiteImageKey, value: string): void {
  memoryCache.set(key, value);
  idbSet(key, value);
  try {
    localStorage.setItem(STORAGE_PREFIX + key, value);
  } catch (quotaErr) {
    console.warn('LocalStorage cheio; imagem mantida em IndexedDB e memória sem perda:', quotaErr);
  }
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { key, dataUrl: value } }));
}

export async function setCustomImage(key: SiteImageKey, dataUrl: string): Promise<void> {
  try {
    // 1. Atualiza localmente imediatamente para resposta instantânea na tela
    persistCustomImageLocally(key, dataUrl);

    // 2. Se Supabase estiver configurado, envia para o Storage e salva a URL pública na tabela site_images
    const client = getSupabaseClient();
    if (client) {
      let finalUrl = dataUrl;
      if (dataUrl.startsWith('data:')) {
        const uploadedUrl = await uploadDataUrlToSupabase(dataUrl, `site/${key}`);
        if (uploadedUrl) {
          finalUrl = uploadedUrl;
          // Substitui o DataURL pesado no cache local pela URL pública leve
          persistCustomImageLocally(key, finalUrl);
        }
      }

      const { error } = await client.from('site_images').upsert({
        key,
        url: finalUrl,
        updated_at: new Date().toISOString(),
      });
      if (error) {
        console.warn('Erro ao salvar imagem no Supabase:', error.message);
      }
    }
  } catch (e) {
    console.error('Erro ao definir imagem customizada:', e);
  }
}

export async function removeCustomImage(key: SiteImageKey): Promise<void> {
  try {
    memoryCache.delete(key);
    await idbDelete(key);
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(STORAGE_PREFIX + key);
    }
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { key, dataUrl: null } }));

    const client = getSupabaseClient();
    if (client) {
      const { error } = await client.from('site_images').delete().eq('key', key);
      if (error) {
        console.warn('Erro ao remover imagem no Supabase:', error.message);
      }
    }
  } catch (e) {
    console.error('Erro ao resetar imagem:', e);
  }
}

// Hook reativo para utilizar imagens no React
export function useSiteImage(key: SiteImageKey, defaultSrc: string): string {
  const [src, setSrc] = useState<string>(() => getCustomImage(key, defaultSrc));

  useEffect(() => {
    function handleUpdate(e: any) {
      if (e.detail?.key === key || !e.detail?.key) {
        setSrc(getCustomImage(key, defaultSrc));
      }
    }
    window.addEventListener(EVENT_NAME, handleUpdate);
    return () => window.removeEventListener(EVENT_NAME, handleUpdate);
  }, [key, defaultSrc]);

  return src;
}

export interface ProcessImageOptions {
  isIcon?: boolean;
  maxDimension?: number;
}

// Otimizador universal de imagens para suportar upload de QUALQUER formato
// (PNG, JPG, JPEG, WEBP, SVG, GIF, AVIF, ICO, BMP, etc.)
export function processImageFile(file: File, options?: ProcessImageOptions): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file) {
      return reject(new Error('Nenhum arquivo recebido.'));
    }

    const fileName = file.name ? file.name.toLowerCase() : '';
    const fileType = file.type ? file.type.toLowerCase() : '';

    // 1. Arquivos SVG: lê como DataURL vetorial preservando nitidez infinita
    if (fileType === 'image/svg+xml' || fileName.endsWith('.svg')) {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error('Erro ao ler arquivo SVG.'));
      reader.readAsDataURL(file);
      return;
    }

    // 2. Arquivos de imagem leves (ex: ícones ou gifs < 80KB)
    if (file.size < 80 * 1024 && (fileType.includes('gif') || fileType.includes('ico') || fileName.endsWith('.ico'))) {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error('Erro ao ler arquivo leve.'));
      reader.readAsDataURL(file);
      return;
    }

    // 3. Processamento universal via Canvas
    const reader = new FileReader();
    reader.onload = (event) => {
      const rawDataUrl = event.target?.result as string;
      if (!rawDataUrl) {
        return reject(new Error('Falha ao processar arquivo.'));
      }

      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = options?.maxDimension || (options?.isIcon ? 512 : 1200);
          let width = img.width || maxDim;
          let height = img.height || maxDim;

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, width);
          canvas.height = Math.max(1, height);
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(rawDataUrl);
            return;
          }

          ctx.clearRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);

          const hasTransparency =
            fileType === 'image/png' ||
            fileType === 'image/webp' ||
            fileType === 'image/gif' ||
            fileName.endsWith('.png') ||
            fileName.endsWith('.webp');

          let resultDataUrl = '';
          if (hasTransparency) {
            resultDataUrl = canvas.toDataURL('image/png');
            // Se o PNG ficou pesado (> 350KB), converte para WEBP mantendo transparência e reduzindo ~80% do peso
            if (resultDataUrl.length > 350 * 1024) {
              try {
                const webpUrl = canvas.toDataURL('image/webp', 0.90);
                if (webpUrl && webpUrl.startsWith('data:image/webp')) {
                  resultDataUrl = webpUrl;
                }
              } catch {
                // mantém png
              }
            }
          } else {
            resultDataUrl = canvas.toDataURL('image/jpeg', 0.88);
          }

          resolve(resultDataUrl || rawDataUrl);
        } catch (canvasErr) {
          console.warn('Canvas fallback para rawDataUrl:', canvasErr);
          resolve(rawDataUrl);
        }
      };

      // Se o formato não puder ser renderizado no canvas 2D diretamente,
      // faz fallback direto para o DataURL original!
      // Isso garante que QUALQUER formato de imagem seja aceito sem dar erro!
      img.onerror = () => {
        console.warn('Image decode fallback para rawDataUrl do arquivo:', fileName);
        resolve(rawDataUrl);
      };

      img.src = rawDataUrl;
    };

    reader.onerror = () => reject(new Error('Erro ao ler arquivo. Verifique se o arquivo está acessível.'));
    reader.readAsDataURL(file);
  });
}
