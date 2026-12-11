import { useState, useEffect } from 'react';
import { getSupabaseClient, SUPABASE_CONFIG_EVENT } from './supabaseClient';

// ─── Tipos ───────────────────────────────────────────────────
export interface ServicePriceOption {
  label: string;
  price: string;
}

export interface ServicePricingSection {
  title: string;
  subtitle?: string;
  items: ServicePriceOption[];
}

export interface ServiceData {
  id: string;
  title: string;
  tagline: string;
  description: string;
  detail: string;
  basePrice: number;
  duration: string;
  iconName: string;          // nome do ícone Lucide (Gem, Scissors, etc.)
  imageKey?: string;
  detailImageKey?: string;
  highlights: string[];
  fullDescription: string;
  pricingSections: ServicePricingSection[];
  addons?: ServicePriceOption[];
  order: number;             // ordem de exibição nos cards
}

// ─── Dados padrão (mesmos do site original) ─────────────────
export const DEFAULT_SERVICES: ServiceData[] = [
  {
    id: 'alongamento',
    title: 'Alongamento em Fibra',
    tagline: 'Alongamento técnico com acabamento natural, curvatura e estrutura personalizada.',
    description: 'Alongamento técnico com acabamento natural, curvatura e estrutura personalizada.',
    detail: 'A partir de R$ 200',
    basePrice: 200,
    duration: '2h a 3h',
    iconName: 'Gem',
    imageKey: 'service_icon_alongamento',
    highlights: [
      'Filamentos de fibra ultrafina de alta pureza',
      'Curvatura C simétrica e ponto de tensão equilibrado',
      'Acabamento slim idêntico à unha natural',
      'Esterilização hospitalar e biossegurança rigorosa'
    ],
    fullDescription: 'Técnica de excelência com filamentos de fibra de vidro moldados individualmente sobre a lâmina natural. Proporciona resistência mecânica exemplar, acabamento ultrafino que não pesa e curvatura personalizada que valoriza o formato das suas mãos.',
    pricingSections: [
      {
        title: 'Ludmila Ribeiro · Atendimento Exclusivo',
        subtitle: 'Duração: 2 a 3 horas · Atendimento personalizado',
        items: [
          { label: 'Aplicação com esmaltação em gel', price: 'R$ 295,00' },
          { label: 'Aplicação com decoração simples', price: 'R$ 295,00' },
          { label: 'Aplicação natural', price: 'R$ 280,00' },
          { label: 'Aplicação com decoração complexa', price: 'Sob consulta' },
        ]
      },
      {
        title: 'Equipe Studio Ludmila',
        subtitle: 'Profissionais qualificadas pelo padrão Ludmila Ribeiro',
        items: [
          { label: 'Aplicação Decorada Simples', price: 'R$ 220,00' },
          { label: 'Aplicação Natural', price: 'R$ 200,00' },
        ]
      }
    ],
    addons: [
      { label: 'Jóias delicadas (par)', price: 'R$ 15,00' },
      { label: 'Reposição de unha quebrada', price: 'R$ 10,00' },
      { label: 'Remoção de alongamento com higienização', price: 'R$ 60,00' },
    ],
    order: 0,
  },
  {
    id: 'manutencao',
    title: 'Manutenção de Fibra',
    tagline: 'Essencial para a saúde e resistência das unhas. Recomendada de 15 a 20 dias.',
    description: 'Essencial para a saúde e resistência das unhas. Recomendada de 15 a 20 dias.',
    detail: 'A partir de R$ 140',
    basePrice: 140,
    duration: '1h30 a 2h',
    iconName: 'Scissors',
    imageKey: 'service_icon_manutencao',
    highlights: [
      'Preservação integral da lâmina ungueal',
      'Reposicionamento do ponto de tensão',
      'Nivelamento perfeito e novo brilho espelhado',
      'Intervalo ideal: 15 a 20 dias'
    ],
    fullDescription: 'Procedimento indispensável para garantir a integridade da sua lâmina natural e evitar infiltrações ou quebras. Nivelamos o crescimento, alinhamos a simetria, recolocamos o gel estrutural e renovamos o acabamento brilhante ou a sua cor favorita.',
    pricingSections: [
      {
        title: 'Ludmila Ribeiro · Atendimento Exclusivo',
        subtitle: 'Recomendado de 15 a 20 dias',
        items: [
          { label: 'Manutenção com esmaltação em gel', price: 'R$ 180,00' },
          { label: 'Manutenção com decoração simples', price: 'R$ 180,00' },
          { label: 'Manutenção natural', price: 'R$ 160,00' },
          { label: 'Manutenção com decoração complexa', price: 'Sob consulta' },
        ]
      },
      {
        title: 'Equipe Studio Ludmila',
        subtitle: 'Recomendado de 15 a 30 dias',
        items: [
          { label: 'Manutenção Decorada Simples', price: 'R$ 160,00' },
          { label: 'Manutenção Natural', price: 'R$ 140,00' },
        ]
      }
    ],
    addons: [
      { label: 'Reposição avulsa durante a manutenção', price: 'R$ 10,00' },
      { label: 'Troca total de formato / arte complexa', price: 'Sob consulta' },
    ],
    order: 1,
  },
  {
    id: 'banho-gel',
    title: 'Banho de Gel',
    tagline: 'Blindagem protetora e fortalecimento das unhas naturais. Atendimento com Ludmila Ribeiro ou Equipe Studio.',
    description: 'Blindagem protetora e fortalecimento das unhas naturais. Atendimento com Ludmila Ribeiro ou Equipe Studio.',
    detail: 'A partir de R$ 140',
    basePrice: 140,
    duration: '1h30 a 2h',
    iconName: 'Sparkles',
    imageKey: 'service_icon_banho_gel',
    highlights: [
      'Blindagem sem alterar o comprimento natural',
      'Evita descamações, lascas e quebras',
      'Brilho espelhado de alta durabilidade',
      'Esmaltação tradicional dura até 3x mais'
    ],
    fullDescription: 'Blindagem sofisticada em gel sobre a lâmina natural para fortalecer, proteger contra quebras e garantir brilho espelhado. Escolha entre o atendimento exclusivo com Ludmila Ribeiro ou com a Equipe Studio.',
    pricingSections: [
      {
        title: 'Ludmila Ribeiro · Atendimento Exclusivo',
        subtitle: 'Atendimento personalizado com a Master Nail Designer',
        items: [
          { label: 'Natural', price: 'R$ 170,00' },
          { label: 'Com Esmaltação em Gel', price: 'R$ 180,00' },
          { label: 'Decoração Simples', price: 'R$ 180,00' },
          { label: 'Decorações Trabalhadas', price: 'Sob consulta' },
        ]
      },
      {
        title: 'Equipe Studio Ludmila',
        subtitle: 'Profissionais qualificadas pelo padrão Ludmila Ribeiro',
        items: [
          { label: 'Natural', price: 'R$ 140,00' },
          { label: 'Com Esmaltação em Gel', price: 'R$ 160,00' },
        ]
      }
    ],
    order: 2,
  },
  {
    id: 'manicure-pedicure',
    title: 'Manicure & Pedicure',
    tagline: 'Cuidado clássico e minucioso para unhas e cutículas com acabamento impecável.',
    description: 'Cuidado clássico e minucioso para unhas e cutículas com acabamento impecável.',
    detail: 'R$ 40 a R$ 90',
    basePrice: 90,
    duration: '45min a 1h30',
    iconName: 'Brush',
    imageKey: 'service_icon_manicure_pedicure',
    highlights: [
      'Cutilagem russa combinada ou tradicional delicada',
      'Alicates e brocas esterilizados em autoclave grau cirúrgico',
      'Lixas, palitos e toalhas 100% descartáveis',
      'Esmaltação uniforme e finalização hidratante'
    ],
    fullDescription: 'O cuidado essencial elevado ao mais alto padrão de higiene e acabamento. Tratamento completo das cutículas sem agressão, desenho harmônico do contorno das unhas e esmaltação impecável com ampla cartela de tonalidades nacionais e importadas.',
    pricingSections: [
      {
        title: 'Menu de Cuidados Mãos & Pés',
        subtitle: 'Atendimento com produtos esterilizados',
        items: [
          { label: 'Pé e Mão completos', price: 'R$ 90,00' },
          { label: 'Pedicure exclusivo', price: 'R$ 60,00' },
          { label: 'Manicure exclusiva', price: 'R$ 40,00' },
          { label: 'Esmaltação em gel (Pé)', price: 'R$ 110,00' },
        ]
      }
    ],
    order: 3,
  },
  {
    id: 'spa-pes',
    title: 'Spa dos Pés',
    tagline: 'Ritual terapêutico com escalda-pés, sais, ervas naturais, massagem e bem-estar.',
    description: 'Ritual terapêutico com escalda-pés, sais, ervas naturais, massagem e bem-estar.',
    detail: 'R$ 80 a R$ 160',
    basePrice: 100,
    duration: '1 hora',
    iconName: 'Star',
    imageKey: 'service_icon_spa_pes',
    highlights: [
      'Escalda-pés aquecido em infusão botânica',
      'Sal grosso e blend de camomila, alecrim e calêndula',
      'Esfoliação suave e renovadora',
      'Massagem relaxante com creme hipernutritivo'
    ],
    fullDescription: 'Uma pausa revigorante criada especialmente para aliviar o cansaço e renovar as energias. O ritual inicia com uma imersão aromática com sais marinhos e flores desidratadas, seguida de esfoliação enzimática para maciez extrema e massagem terapêutica que ativa a circulação.',
    pricingSections: [
      {
        title: 'Menu Spa dos Pés',
        subtitle: 'Infusão botânica de camomila, alecrim e calêndula',
        items: [
          { label: 'Spa dos Pés Completo', price: 'R$ 100,00' },
          { label: 'Spa dos Pés + Pedicure Tradicional', price: 'R$ 160,00' },
          { label: 'Sal Grosso com Ervas (Escalda-pés)', price: 'R$ 80,00' },
          { label: 'Sal Grosso com Ervas + Pedicure', price: 'R$ 140,00' },
        ]
      }
    ],
    order: 4,
  },
  {
    id: 'argiloterapia',
    title: 'Argiloterapia & Óleos',
    tagline: 'Argila branca enriquecida com lavanda, melaleuca e copaíba para renovação profunda.',
    description: 'Argila branca enriquecida com lavanda, melaleuca e copaíba para renovação profunda.',
    detail: 'R$ 90 a R$ 180',
    basePrice: 90,
    duration: '1 hora',
    iconName: 'Heart',
    imageKey: 'service_icon_argiloterapia',
    highlights: [
      'Argila branca pura rica em oligoelementos',
      'Blend exclusivo de lavanda, melaleuca e copaíba',
      'Ação desintoxicante, clareadora e cicatrizante',
      'Sensação de leveza e maciez imediata'
    ],
    fullDescription: 'Tratamento natural de alta performance indicado para desintoxicar, nutrir e acalmar a pele dos pés e tornozelos. A sinergia entre a argila micronizada e óleos essenciais terapêuticos regenera rachaduras superficiais, combate inflamações e promove relaxamento sensorial pleno.',
    pricingSections: [
      {
        title: 'Menu Argiloterapia & Sinergias',
        subtitle: 'Lavanda, melaleuca (tea tree) e bálsamo de copaíba',
        items: [
          { label: 'Argiloterapia Pura', price: 'R$ 90,00' },
          { label: 'Argiloterapia + Pedicure Tradicional', price: 'R$ 150,00' },
          { label: 'Completo: Pedicure + Spa dos Pés + Argiloterapia', price: 'R$ 180,00' },
        ]
      }
    ],
    order: 5,
  },
];

// ─── LocalStorage + Supabase ──────────────────────────────────
const STORAGE_KEY = 'studio_services_v2';
const SETTINGS_KEY = 'services';
const EVENT_NAME = 'studio-services-changed';

export function getServices(): ServiceData[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SERVICES;
    const parsed = JSON.parse(raw) as ServiceData[];
    return parsed.sort((a, b) => a.order - b.order);
  } catch {
    return DEFAULT_SERVICES;
  }
}

export async function syncServicesFromSupabase(): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;

  try {
    const { data, error } = await client
      .from('site_settings')
      .select('value')
      .eq('key', SETTINGS_KEY)
      .maybeSingle();

    if (!error && Array.isArray(data?.value)) {
      const sorted = [...(data.value as ServiceData[])].sort((a, b) => a.order - b.order);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sorted));
      window.dispatchEvent(new Event(EVENT_NAME));
    }
  } catch (err) {
    console.warn('Erro ao sincronizar serviços com Supabase:', err);
  }
}

export function saveServices(services: ServiceData[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
    window.dispatchEvent(new Event(EVENT_NAME));

    const client = getSupabaseClient();
    if (client) {
      client
        .from('site_settings')
        .upsert({
          key: SETTINGS_KEY,
          value: services,
          updated_at: new Date().toISOString(),
        })
        .then(({ error }) => {
          if (error) console.warn('Erro ao salvar serviços no Supabase:', error.message);
        });
    }
  } catch (err) {
    console.error('Erro ao salvar serviços:', err);
  }
}

export function saveService(service: ServiceData): void {
  const all = getServices();
  const idx = all.findIndex((s) => s.id === service.id);
  if (idx >= 0) {
    all[idx] = service;
  } else {
    all.push(service);
  }
  saveServices(all);
}

export function deleteService(id: string): void {
  const all = getServices().filter((s) => s.id !== id);
  // reordenar
  all.forEach((s, i) => { s.order = i; });
  saveServices(all);
}

export function resetServices(): ServiceData[] {
  try {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event(EVENT_NAME));

    const client = getSupabaseClient();
    if (client) {
      client
        .from('site_settings')
        .delete()
        .eq('key', SETTINGS_KEY)
        .then(({ error }) => {
          if (error) console.warn('Erro ao resetar serviços no Supabase:', error.message);
        });
    }
  } catch (err) {
    console.error('Erro ao resetar serviços:', err);
  }
  return DEFAULT_SERVICES;
}

if (typeof window !== 'undefined') {
  syncServicesFromSupabase();
  window.addEventListener(SUPABASE_CONFIG_EVENT, () => {
    syncServicesFromSupabase();
  });
}

// ─── Hook reativo ────────────────────────────────────────────
export function useServices(): ServiceData[] {
  const [services, setServices] = useState<ServiceData[]>(getServices);

  useEffect(() => {
    function handleUpdate() {
      setServices(getServices());
    }
    window.addEventListener(EVENT_NAME, handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener(EVENT_NAME, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return services;
}

// ─── Mapeamento de nomes de ícone Lucide ─────────────────────
export const AVAILABLE_ICONS = [
  'Gem', 'Scissors', 'Sparkles', 'Brush', 'Star', 'Heart',
  'Shield', 'Flower2', 'Droplets', 'Flame', 'Sun', 'Moon',
  'Zap', 'Crown', 'Diamond', 'Palette', 'HandHeart', 'Leaf',
] as const;
