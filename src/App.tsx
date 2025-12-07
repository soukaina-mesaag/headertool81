import { useState } from 'react';
import { Copy, RefreshCw, ArrowRight, Trash2, Plus } from 'lucide-react';

interface Replacement {
  id: number;
  find: string;
  replace: string;
}

function App() {
  const [originalText, setOriginalText] = useState('');
  const [replacements, setReplacements] = useState<Replacement[]>([
    { id: 1, find: '', replace: '' },
    { id: 2, find: '', replace: '' },
    { id: 3, find: '', replace: '' },
    { id: 4, find: '', replace: '' },
  ]);
  const [copied, setCopied] = useState(false);
  const [nextId, setNextId] = useState(5);

  let resultText = originalText;
  replacements.forEach((r) => {
    if (r.find) {
      resultText = resultText.split(r.find).join(r.replace);
    }
  });

  const handleCopy = async () => {
    await navigator.clipboard.writeText(resultText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setOriginalText('');
    setReplacements([
      { id: 1, find: '', replace: '' },
      { id: 2, find: '', replace: '' },
      { id: 3, find: '', replace: '' },
      { id: 4, find: '', replace: '' },
    ]);
  };

  const handleUpdateReplacement = (id: number, field: 'find' | 'replace', value: string) => {
    setReplacements(
      replacements.map((r) =>
        r.id === id ? { ...r, [field]: value } : r
      )
    );
  };

  const handleDeleteReplacement = (id: number) => {
    if (replacements.length > 1) {
      setReplacements(replacements.filter((r) => r.id !== id));
    }
  };

  const handleAddReplacement = () => {
    setReplacements([...replacements, { id: nextId, find: '', replace: '' }]);
    setNextId(nextId + 1);
  };

  const getTotalMatches = () => {
    let text = originalText;
    let total = 0;
    replacements.forEach((r) => {
      if (r.find) {
        const matches = text.split(r.find).length - 1;
        total += matches;
        text = text.split(r.find).join(r.replace);
      }
    });
    return total;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-3">
            Multi Replace
          </h1>
          <p className="text-slate-600 text-lg">
            Find and replace multiple text patterns at once
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Original Text
              </label>
              <textarea
                value={originalText}
                onChange={(e) => setOriginalText(e.target.value)}
                placeholder="Paste your text here..."
                className="w-full h-64 px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
              />
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-800">Replacements</h2>
                <button
                  onClick={handleAddReplacement}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add More
                </button>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {replacements.map((replacement, index) => (
                  <div
                    key={replacement.id}
                    className="flex gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200"
                  >
                    <div className="flex-1">
                      <input
                        type="text"
                        value={replacement.find}
                        onChange={(e) =>
                          handleUpdateReplacement(replacement.id, 'find', e.target.value)
                        }
                        placeholder={`Find #${index + 1}`}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors text-sm"
                      />
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-400 flex-shrink-0 mt-2" />
                    <div className="flex-1">
                      <input
                        type="text"
                        value={replacement.replace}
                        onChange={(e) =>
                          handleUpdateReplacement(replacement.id, 'replace', e.target.value)
                        }
                        placeholder={`Replace with #${index + 1}`}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors text-sm"
                      />
                    </div>
                    {replacements.length > 1 && (
                      <button
                        onClick={() => handleDeleteReplacement(replacement.id)}
                        className="px-2 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-700">Result</h3>
                <div className="flex gap-2">
                  <button
                    onClick={handleReset}
                    className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleCopy}
                    disabled={!resultText}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Copy className="w-4 h-4" />
                    Copy
                  </button>
                </div>
              </div>
              <div className="w-full h-64 px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl overflow-y-auto">
                <p className="text-slate-800 whitespace-pre-wrap break-words text-sm leading-relaxed">
                  {resultText || (
                    <span className="text-slate-400">
                      Your replaced text will appear here...
                    </span>
                  )}
                </p>
              </div>
              {getTotalMatches() > 0 && (
                <p className="mt-3 text-sm text-slate-600">
                  {getTotalMatches()} {getTotalMatches() === 1 ? 'replacement' : 'replacements'} made
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500">
            All replacements happen instantly as you type
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
