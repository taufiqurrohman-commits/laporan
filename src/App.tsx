import { useState, useEffect } from 'react';
import { 
  UserCircle, 
  LogOut, 
  ClipboardList, 
  PlusCircle, 
  Table as TableIcon, 
  FileText, 
  Download, 
  Edit2, 
  Search
} from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

// --- DATA & TYPES ---

const STUDENT_LIST = [
  "AGUNG SAFAATUL IKHROM", "AHMAD AINUR ROPIK", "AHMAD ALAN ALBAR", "AHMAD AUFAL MAROM",
  "AHMAD DANIL AKROM", "AHMAD MAULANA NADHIF", "ALVIAN NAUFAL KARIM", "ARDHI BAHRUR RIZQI",
  "DIKA SATRIA PRATAMA", "DZUNNUN AUFA MUTHO'", "ESHAN BAZLA AHMAD", "FAHTUM AALSYAH",
  "FARIH ELFAN AL AZIZI", "FRIZA DIO NOVANKA", "M. AYUB MAULANA", "M. SYARIF ULIN NUHA",
  "MOH. DIMAS NURRAHMAN", "MOHAMMAD AFWAN MARJUWAN", "MOHAMMAD FAREL PAMUNGKAS",
  "MORENO FERDHIANATA RAFAEL FERMANDHEZ", "MUH.LUTHFI HAKIM", "MUHAMAD HILMAN MAKKI RAFSANJANI ZEIN",
  "MUHAMMAD ZA'IM MUBARROK", "MUHAMMAD ALI RIDHO", "MUHAMMAD AQILA ALIF MADANI",
  "MUHAMMAD AZAM AL MUBAROK", "MUHAMMAD DIQY SUBASTIYAR", "MUHAMMAD FARIDL SAEFUDDIN",
  "MUHAMMAD HABIBUR ROHMAN", "MUHAMMAD KAMAL MUWAFFA", "MUHAMMAD LATHOIFUL MINAN",
  "MUHAMMAD MUSTHOFA KAMAL", "MUHAMMAD RISFIK DHANIS HAEKAL", "MUHAMMAD SABILUNNAJA",
  "MUHAMMAD SYAHRUL 'ULA ASSALIKI", "MUHAMMAD UZAIR DANIAL ARDIANSYAH", "NAJWAN OCTAVIO",
  "RAFKA SETYA PRATAMA", "RAMA PERDANA IRAWAN", "RISKI DEWA RAHMADANI", "ROJIH MARDLIYAN AHMAD",
  "SABANTA BADRUL KAMAL", "SHODIQUL AHLISH", "SYAUQIY SYIHAB MISBAH", "TAMIM KHOIRUL HADI",
  "YUSRIL FAUZI KAMIL", "YUSUF FIRDAUS SAPUTRA", "Fauzan"
];

interface StudentCase {
  id: string;
  studentName: string;
  studentClass: string;
  category: 'Pelanggaran' | 'Prestasi' | 'Lainnya';
  description: string;
  reporterName: string;
  date: string;
}

interface User {
  name: string;
  role: 'admin';
}

// --- COMPONENTS ---

const Navbar = ({ user, onLogout, activeTab, setActiveTab }: any) => (
  <nav className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-16 justify-between items-center">
        <button onClick={() => setActiveTab('table')} className="flex items-center space-x-2 cursor-pointer">
          <ClipboardList className="h-8 w-8 text-blue-600" />
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">SIPKAS</span>
        </button>
        <div className="hidden md:flex items-center space-x-4">
          <button onClick={() => setActiveTab('table')} className={`px-3 py-2 rounded-md text-sm font-medium ${activeTab === 'table' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}>Rekap Tabel</button>
          <button onClick={() => setActiveTab('add')} className={`px-3 py-2 rounded-md text-sm font-medium ${activeTab === 'add' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}>Tambah Kasus</button>
        </div>
        <div className="flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700 hidden sm:inline">{user.name}</span>
              <button onClick={onLogout} className="text-gray-500 hover:text-red-600"><LogOut size={20} /></button>
            </div>
          ) : (
            <button onClick={() => setActiveTab('login')} className="px-4 py-2 text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">Login</button>
          )}
        </div>
      </div>
    </div>
    <div className="md:hidden flex border-t border-gray-100">
      <button onClick={() => setActiveTab('table')} className={`flex-1 py-3 flex items-center justify-center space-x-1 ${activeTab === 'table' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}>
        <TableIcon size={18} /><span className="text-[10px] font-medium">Tabel</span>
      </button>
      <button onClick={() => setActiveTab('add')} className={`flex-1 py-3 flex items-center justify-center space-x-1 ${activeTab === 'add' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}>
        <PlusCircle size={18} /><span className="text-[10px] font-medium">Tambah</span>
      </button>
    </div>
  </nav>
);

const LoginForm = ({ onLogin, onCancel }: any) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (name.toLowerCase() === 'taufiq' && password === '123') {
      onLogin({ name: 'Taufiq', role: 'admin' });
    } else {
      setError('Username atau password salah!');
    }
  };
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100 mt-10">
      <div className="text-center mb-8">
        <UserCircle size={48} className="mx-auto text-blue-600 mb-2" />
        <h2 className="text-2xl font-bold">Login Petugas</h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg">{error}</div>}
        <input type="text" placeholder="Username" className="w-full p-2 border rounded-lg" value={name} onChange={e => setName(e.target.value)} required />
        <input type="password" placeholder="Password" className="w-full p-2 border rounded-lg" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Masuk</button>
        <button type="button" onClick={onCancel} className="w-full text-sm text-gray-500">Batal</button>
      </form>
    </div>
  );
};

const CaseTable = ({ cases, user, onEdit }: any) => {
  const exportCSV = () => {
    const headers = ['Tanggal', 'Siswa', 'Kelas', 'Kategori', 'Deskripsi'];
    const rows = cases.map((c: any) => [c.date, c.studentName, c.studentClass, c.category, c.description]);
    const content = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([content], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rekap-kasus.csv';
    a.click();
  };
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold flex items-center gap-2"><FileText className="text-blue-600" /> Rekap Data</h2>
        <button onClick={exportCSV} className="flex items-center gap-2 bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm"><Download size={16} /> Ekspor CSV</button>
      </div>
      <div className="bg-white rounded-xl shadow border overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500 font-bold">
            <tr>
              <th className="px-4 py-3">Waktu</th>
              <th className="px-4 py-3">Nama Siswa</th>
              <th className="px-4 py-3">Kelas</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Keterangan</th>
              {user && <th className="px-4 py-3 text-right">Aksi</th>}
            </tr>
          </thead>
          <tbody className="divide-y text-sm">
            {cases.length === 0 ? (
              <tr><td colSpan={user ? 6 : 5} className="p-10 text-center text-gray-400">Belum ada data.</td></tr>
            ) : (
              cases.map((c: any) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 whitespace-nowrap">{format(new Date(c.date), 'dd/MM/yy HH:mm', { locale: id })}</td>
                  <td className="px-4 py-3 font-medium">{c.studentName}</td>
                  <td className="px-4 py-3">{c.studentClass}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${c.category === 'Pelanggaran' ? 'bg-red-100 text-red-700' : c.category === 'Prestasi' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>{c.category}</span>
                  </td>
                  <td className="px-4 py-3 max-w-xs truncate">{c.description}</td>
                  {user && (
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => onEdit(c)} className="text-blue-600 p-1 hover:bg-blue-50 rounded"><Edit2 size={14} /></button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const CaseForm = ({ user, onAdd, onUpdate, editingCase, onCancel }: any) => {
  const [formData, setFormData] = useState({
    studentName: editingCase?.studentName || '',
    studentClass: editingCase?.studentClass || '',
    category: editingCase?.category || 'Pelanggaran',
    description: editingCase?.description || ''
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (editingCase) onUpdate({ ...editingCase, ...formData });
    else onAdd({ ...formData, id: crypto.randomUUID(), date: new Date().toISOString(), reporterName: user.name });
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-lg border">
      <h2 className="text-xl font-bold mb-6">{editingCase ? 'Edit Laporan' : 'Tambah Laporan'}</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">NAMA SISWA</label>
            <div className="relative">
              <input list="names" value={formData.studentName} onChange={e => setFormData({...formData, studentName: e.target.value})} className="w-full p-2 border rounded-lg pl-8" placeholder="Cari nama..." required />
              <Search className="absolute left-2.5 top-2.5 text-gray-400" size={16} />
              <datalist id="names">{STUDENT_LIST.map(n => <option key={n} value={n} />)}</datalist>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">KELAS</label>
            <input value={formData.studentClass} onChange={e => setFormData({...formData, studentClass: e.target.value})} className="w-full p-2 border rounded-lg" placeholder="Contoh: XII IPA 1" required />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1">KATEGORI</label>
          <div className="flex gap-2">
            {['Pelanggaran', 'Prestasi', 'Lainnya'].map(cat => (
              <button key={cat} type="button" onClick={() => setFormData({...formData, category: cat as any})} className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-all ${formData.category === cat ? 'bg-blue-600 border-blue-600 text-white' : 'bg-gray-50 text-gray-600'}`}>{cat}</button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1">DESKRIPSI</label>
          <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full p-2 border rounded-lg h-32" placeholder="Detail kejadian..." required />
        </div>
        <div className="flex gap-3">
          <button type="submit" className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700">Simpan</button>
          <button type="button" onClick={onCancel} className="px-6 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold">Batal</button>
        </div>
      </form>
    </div>
  );
};

// --- MAIN APP ---

export function App() {
  const [user, setUser] = useState<User | null>(() => {
    const s = localStorage.getItem('sipkas_auth');
    return s ? JSON.parse(s) : null;
  });
  const [cases, setCases] = useState<StudentCase[]>(() => {
    const s = localStorage.getItem('sipkas_data');
    return s ? JSON.parse(s) : [];
  });
  const [activeTab, setActiveTab] = useState<'table' | 'add' | 'login'>('table');
  const [editingCase, setEditingCase] = useState<StudentCase | null>(null);

  useEffect(() => { localStorage.setItem('sipkas_data', JSON.stringify(cases)); }, [cases]);
  useEffect(() => { 
    if (user) localStorage.setItem('sipkas_auth', JSON.stringify(user));
    else localStorage.removeItem('sipkas_auth');
  }, [user]);

  const handleEdit = (c: StudentCase) => {
    setEditingCase(c);
    setActiveTab('add');
  };

  const handleUpdate = (updated: StudentCase) => {
    setCases(cases.map(c => c.id === updated.id ? updated : c));
    setEditingCase(null);
    setActiveTab('table');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={() => setUser(null)} activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="max-w-7xl mx-auto p-4 py-8">
        {activeTab === 'login' && <LoginForm onLogin={(u: User) => { setUser(u); setActiveTab('table'); }} onCancel={() => setActiveTab('table')} />}
        {activeTab === 'table' && <CaseTable cases={cases} user={user} onEdit={handleEdit} />}
        {activeTab === 'add' && (
          !user ? <LoginForm onLogin={(u: User) => { setUser(u); setActiveTab('add'); }} onCancel={() => setActiveTab('table')} /> 
          : <CaseForm user={user} onAdd={(c: any) => { setCases([c, ...cases]); setActiveTab('table'); }} onUpdate={handleUpdate} editingCase={editingCase} onCancel={() => { setEditingCase(null); setActiveTab('table'); }} />
        )}
      </main>
      <footer className="text-center p-8 text-gray-400 text-[10px] uppercase tracking-widest">
        &copy; {new Date().getFullYear()} SIPKAS - Sistem Pencatatan Kasus Siswa
      </footer>
    </div>
  );
}
