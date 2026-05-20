"use client";

interface Data {
  title: string;
  description: string;
  category: string;
  image?: string;
}

interface Props {
  data: Data;
  onChange: (data: Data) => void;
}

export function BasicDataStep({ data, onChange }: Props) {
  const update = (key: keyof Data, value: string) => {
    onChange({ ...data, [key]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-surface-50 mb-1">Dados Básicos</h3>
        <p className="text-sm text-surface-400">Informações principais da sua campanha</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-300 mb-1.5">Título da Campanha</label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => update("title", e.target.value)}
          placeholder="Ex: Plataforma DeFi para Educação Financeira"
          className="input-field"
          maxLength={100}
        />
        <p className="text-xs text-surface-500 mt-1">{data.title.length}/100 caracteres</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-300 mb-1.5">Descrição</label>
        <textarea
          value={data.description}
          onChange={(e) => update("description", e.target.value)}
          placeholder="Descreva seu projeto, objetivos e como os fundos serão utilizados..."
          className="input-field min-h-[120px] resize-y"
          maxLength={1000}
        />
        <p className="text-xs text-surface-500 mt-1">{data.description.length}/1000 caracteres</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-300 mb-1.5">Categoria</label>
        <select
          value={data.category}
          onChange={(e) => update("category", e.target.value)}
          className="input-field"
        >
          <option value="">Selecione uma categoria</option>
          <option value="tecnologia">Tecnologia</option>
          <option value="arte">Arte</option>
          <option value="musica">Música</option>
          <option value="jogos">Jogos</option>
          <option value="educacao">Educação</option>
          <option value="social">Social</option>
          <option value="outro">Outro</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-300 mb-1.5">Imagem de Capa</label>
        <div className="border-2 border-dashed border-surface-700 rounded-xl p-8 text-center hover:border-primary-500/30 transition-colors cursor-pointer">
          <p className="text-sm text-surface-400">Arraste uma imagem ou clique para selecionar</p>
          <p className="text-xs text-surface-500 mt-1">Recomendado: 1200x630px, max 5MB</p>
        </div>
      </div>
    </div>
  );
}
