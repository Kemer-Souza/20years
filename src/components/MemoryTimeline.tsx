import { useState } from 'react';
import { Heart, Plus, Calendar, Image as ImageIcon, Trash2, X } from 'lucide-react';

interface Memory {
  id: number;
  title: string;
  date: string;
  description: string;
  category: string;
}

export default function MemoryTimeline() {
  const [memories, setMemories] = useState<Memory[]>([
    {
      id: 1,
      title: "O primiero Oi",
      date: "1 de Maio de 2023",
      description: "Onde tudo começou e deu inicio a nossa historia! Procurou xuxinha e econtrou o amor da sua vida KKKK",
      category: "Início"
    },
    {
      id: 2,
      title: "O pedido de namoro",
      date: "2 de agosto de 2023",
      description: "Quando você disse simm pra mim. E meu coração quase parou de ansiedade KKK.",
      category: "Namoro"
    },
    {
      id: 3,
      title: "Pedido de Casamento",
      date: "17 de Maio de 2024",
      description: "Aquele momento mágico em que a melhor arte estava diante dos meus olhos (você).",
      category: "Pedido"
    },
 
     {
      id: 4,
      title: "O 2° Sim Mais Lindo",
      date: "15 de fevereiro de 2025",
      description: "Quando dissemos sim um ao outro. Um dos dias mais emocionantes da minha vida, aqui meu coração bateu a mil por hora e foi choro que não acaba mais (era só a chuva ok).",
      category: "Casamento"
    },
  ]);

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Momento');
  const [showForm, setShowForm] = useState(false);

  const addMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date || !description) return;

    const newMemory: Memory = {
      id: Date.now(),
      title,
      date,
      description,
      category
    };

    setMemories([...memories, newMemory]);
    setTitle('');
    setDate('');
    setDescription('');
    setShowForm(false);
  };

  const deleteMemory = (id: number) => {
    setMemories(memories.filter(m => m.id !== id));
  };

  return (
    <div className="py-12 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="font-dancing text-4xl md:text-5xl text-purple-200 mb-3">Nossa Linha do Tempo</h2>
        <p className="text-purple-300 font-sans-jakarta text-sm">Algumas datas importantes para mim.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {memories.map((memory) => (
          <div
            key={memory.id}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 relative overflow-hidden group hover:bg-white/15 transition-all shadow-xl flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 p-4">
              <span className="text-xs font-semibold bg-purple-500/30 text-purple-200 px-3 py-1 rounded-full border border-purple-300/20">
                {memory.category}
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 text-purple-300 text-xs mb-3 font-medium">
                <Calendar className="w-3.5 h-3.5" />
                <span>{memory.date}</span>
              </div>
              <h4 className="font-playfair text-xl text-white font-semibold mb-3">{memory.title}</h4>
              <p className="font-sans-jakarta text-purple-200/80 text-sm leading-relaxed">{memory.description}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-1.5 text-pink-400">
                <Heart className="w-4 h-4 fill-pink-500" />
                <span className="text-xs font-serif italic">Para sempre</span>
              </div>
              <button
                onClick={() => deleteMemory(memory.id)}
                className="text-purple-300/50 hover:text-red-400 transition-colors p-1 rounded-full hover:bg-white/5"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        {
        memories.length < 3&&(
        <div className="border border-dashed border-purple-400/40 rounded-3xl p-6 flex flex-col items-center justify-center text-center bg-purple-950/20 hover:bg-purple-900/20 transition-all cursor-pointer min-h-[220px]" onClick={() => setShowForm(!showForm)}>
          <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-200 mb-3">
            <Plus className="w-6 h-6 animate-pulse" />
          </div>
          <p className="font-playfair text-lg text-purple-200 font-medium">Adicionar Memória</p>
          <p className="font-sans-jakarta text-xs text-purple-300/70 mt-1">Clique para eternizar mais um momento</p>
        </div>

        )
        }
      </div>

      {(showForm && memories.length < 3) && (
        <form onSubmit={addMemory} className="bg-purple-900/50 backdrop-blur-xl border border-purple-400/30 rounded-3xl p-6 max-w-lg mx-auto mb-12 shadow-2xl animate-fade-in-up">
          <div className='flex flex-row justify-between'>
          <h3 className="font-playfair text-xl text-white mb-4 flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-purple-300" /> Nova Memória
          </h3>

          <X className="w-5 h-5 text-purple-300 cursor-pointer hover:text-purple-500 transition-colors" onClick={() => setShowForm(false)} />

          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs text-purple-300 mb-1 font-medium">Título</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Viagem Inesquecível"
                className="w-full bg-purple-950/50 border border-purple-500/40 rounded-xl px-4 py-2.5 text-white placeholder-purple-400/50 text-sm focus:outline-none focus:border-purple-300"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-purple-300 mb-1 font-medium">Data</label>
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="Ex: 08/04/2026"
                  className="w-full bg-purple-950/50 border border-purple-500/40 rounded-xl px-4 py-2.5 text-white placeholder-purple-400/50 text-sm focus:outline-none focus:border-purple-300"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-purple-300 mb-1 font-medium">Categoria</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-purple-950/50 border border-purple-500/40 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-300"
                >
                  <option value="Encontro">Encontro</option>
                  <option value="Namoro">Namoro</option>
                  <option value="Comemoração">Comemoração</option>
                  <option value="Momento">Momento</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-purple-300 mb-1 font-medium">Sua Descrição</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Conte um pouco sobre esse dia especial..."
                className="w-full bg-purple-950/50 border border-purple-500/40 rounded-xl px-4 py-2.5 text-white placeholder-purple-400/50 text-sm focus:outline-none focus:border-purple-300 min-h-[100px]"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 rounded-xl shadow-lg transition-all active:scale-95 text-sm"
            >
              Guardar na Nossa Linha do Tempo
            </button>
          </div>
        </form>
      )}
    </div>
  );
}