import { useState } from 'react'
import { ArrowUpRight, CalendarDays, Goal, Plus, Users } from 'lucide-react'
import { AppShell } from '../../../app/layouts/AppShell.jsx'
import { PageHeader } from '../../../components/shared/PageHeader.jsx'
import { ContentContainer } from '../../../components/shared/ContentContainer.jsx'
import { Avatar } from '../../../components/ui/Avatar.jsx'
import { Badge } from '../../../components/ui/Badge.jsx'
import { Button } from '../../../components/ui/Button.jsx'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../../../components/ui/Card.jsx'
import { Checkbox } from '../../../components/ui/Checkbox.jsx'
import { Dialog } from '../../../components/ui/Dialog.jsx'
import { DropdownMenu } from '../../../components/ui/DropdownMenu.jsx'
import { Input } from '../../../components/ui/Input.jsx'
import { Label } from '../../../components/ui/Label.jsx'
import { Select } from '../../../components/ui/Select.jsx'
import { Skeleton } from '../../../components/ui/Skeleton.jsx'
import { Spinner } from '../../../components/ui/Spinner.jsx'
import { Table } from '../../../components/ui/table/Table.jsx'
import { TableBody } from '../../../components/ui/table/TableBody.jsx'
import { TableCell } from '../../../components/ui/table/TableCell.jsx'
import { TableHeader } from '../../../components/ui/table/TableHeader.jsx'
import { TableRow } from '../../../components/ui/table/TableRow.jsx'
import { Tabs } from '../../../components/ui/Tabs.jsx'
import { Textarea } from '../../../components/ui/Textarea.jsx'
import { useToast } from '../../../hooks/useToast.js'
import { SupabaseConnectionCheck } from '../components/SupabaseConnectionCheck.jsx'

const demoTeams = [
  { name: 'Garuda Muda (demo)', initials: 'GM', status: 'Pendaftaran' },
  { name: 'Pesisir United (demo)', initials: 'PU', status: 'Terverifikasi' },
  { name: 'Kota FC (demo)', initials: 'KF', status: 'Menunggu' },
]

function PreviewSection({ id, title, description, children }) {
  return <section className="scroll-mt-24 space-y-4" id={id}><div><h2 className="text-lg font-semibold text-foreground">{title}</h2>{description && <p className="mt-1 text-sm text-muted">{description}</p>}</div>{children}</section>
}

function UIPreviewPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [checked, setChecked] = useState(true)
  const { showToast } = useToast()

  return (
    <AppShell>
      <ContentContainer>
        <PageHeader breadcrumbs={['Workspace', 'Design system']} description="Kumpulan pola UI dan komponen TarkamPro. Semua konten dan baris di halaman ini hanya data demo." title="UI Preview" actions={<Badge variant="info">Development only</Badge>} />

        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          {[
            { label: 'Turnamen (demo)', value: '08', icon: Goal, color: 'text-green-300' },
            { label: 'Tim (demo)', value: '24', icon: Users, color: 'text-blue-300' },
            { label: 'Jadwal (demo)', value: '12', icon: CalendarDays, color: 'text-amber-300' },
          ].map(({ label, value, icon: Icon, color }) => <Card key={label}><CardContent className="flex items-center justify-between"><div><p className="text-sm text-muted">{label}</p><p className="mt-2 text-2xl font-bold tracking-tight">{value}</p><p className="mt-1 text-xs text-muted">Contoh visual saja</p></div><span className={`grid size-11 place-items-center rounded-lg bg-surface-raised ${color}`}><Icon aria-hidden="true" size={20} /></span></CardContent></Card>)}
        </div>

        <div className="mb-10"><SupabaseConnectionCheck /></div>

        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0 space-y-10">
            <PreviewSection description="Palette utama dark mode dan state semantik." title="Warna">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{[
                ['Background', '--tp-background'], ['Surface', '--tp-surface'], ['Primary', '--tp-primary'], ['Accent', '--tp-accent'], ['Danger', '--tp-danger'], ['Warning', '--tp-warning'], ['Info', '--tp-info'], ['Text', '--tp-text'], ['Muted', '--tp-muted'], ['Border', '--tp-border'],
              ].map(([name, token]) => <div className="rounded-lg border border-border bg-surface p-3" key={token}><span className="mb-2 block h-10 rounded-md border border-white/10" style={{ backgroundColor: `var(${token})` }} /><span className="block text-xs font-medium">{name}</span><code className="mt-1 block truncate text-[10px] text-muted">{token}</code></div>)}</div>
            </PreviewSection>

            <PreviewSection description="Inter dengan fallback system sans-serif; heading, body, dan caption." title="Typography">
              <Card><CardContent className="space-y-4"><div><p className="text-2xl font-bold tracking-tight">Judul halaman · 24–30px</p><p className="text-xs text-muted">Bold / semibold</p></div><div><p className="text-lg font-semibold">Judul section · 18–20px</p><p className="text-xs text-muted">Semibold</p></div><p className="text-sm leading-6 text-slate-300">Teks isi menjelaskan konteks sebuah halaman dan membantu pengguna memahami langkah berikutnya.</p><p className="text-xs text-muted">Caption · 12–13px</p></CardContent></Card>
            </PreviewSection>

            <PreviewSection id="buttons" description="Variant, ukuran, ikon, loading, dan disabled state." title="Button">
              <Card><CardContent className="flex flex-wrap items-center gap-3">{['primary', 'secondary', 'outline', 'ghost', 'danger'].map((variant) => <Button key={variant} variant={variant}>{variant[0].toUpperCase() + variant.slice(1)}</Button>)}<Button icon={<Plus size={16} />} size="sm">Tambah</Button><Button loading>Memproses</Button><Button disabled variant="outline">Disabled</Button><Button fullWidth size="sm" variant="secondary">Lebar penuh</Button></CardContent></Card>
            </PreviewSection>

            <PreviewSection description="Label, validasi, disabled, dan kontrol native yang dapat diakses keyboard." title="Form controls">
              <Card><CardContent className="grid gap-5 md:grid-cols-2"><Input id="preview-name" label="Nama tampilan" placeholder="Contoh: Garuda Muda" /><Input error="Format email belum sesuai." id="preview-email" label="Email demo" placeholder="nama@contoh.id" /><Select id="preview-category" label="Kategori" options={[{ value: 'open', label: 'Open (demo)' }, { value: 'u17', label: 'U-17 (demo)' }]} /><Textarea id="preview-notes" label="Catatan" placeholder="Tulis catatan demo..." rows={3} /><div><Label htmlFor="preview-required" required>Field wajib</Label><Input id="preview-required" placeholder="Ditandai oleh Label" /></div><div className="flex items-center"><Checkbox checked={checked} description="Contoh checkbox dengan state lokal." id="preview-check" label="Aktifkan opsi demo" onChange={(event) => setChecked(event.target.checked)} /></div></CardContent></Card>
            </PreviewSection>

            <PreviewSection description="Status semantik, komposisi card, dan avatar fallback." title="Badge, Card, Avatar">
              <div className="grid gap-4 lg:grid-cols-2"><Card><CardHeader><div className="flex items-center justify-between"><CardTitle>Card turnamen (demo)</CardTitle><Badge variant="success">Aktif</Badge></div><p className="text-sm text-muted">Komposisi header, content, dan footer.</p></CardHeader><CardContent><div className="flex flex-wrap items-center gap-2"><Badge>Default</Badge><Badge variant="success">Success</Badge><Badge variant="warning">Warning</Badge><Badge variant="danger">Danger</Badge><Badge variant="info">Info</Badge></div></CardContent><CardFooter><Avatar name="Garuda Muda" size="sm" /><span className="text-sm text-muted">3 tim demo terdaftar</span><Button className="ml-auto" icon={<ArrowUpRight size={15} />} size="sm" variant="ghost">Detail demo</Button></CardFooter></Card><Card><CardHeader><CardTitle>Avatar</CardTitle><p className="text-sm text-muted">Inisial fallback dan ukuran.</p></CardHeader><CardContent className="flex items-center gap-4"><Avatar name="Admin Demo" size="sm" /><Avatar name="Garuda Muda" size="md" /><Avatar name="Pesisir United" size="lg" /></CardContent></Card></div>
            </PreviewSection>

            <PreviewSection description="Native table semantics dengan area horizontal scroll pada layar sempit." title="Table">
              <Card><CardHeader><CardTitle>Tim terdaftar (data demo)</CardTitle></CardHeader><Table><TableHeader><TableRow><TableCell as="th" scope="col">Tim</TableCell><TableCell as="th" scope="col">Status</TableCell><TableCell as="th" scope="col">Kategori</TableCell></TableRow></TableHeader><TableBody>{demoTeams.map((team, index) => <TableRow key={team.name}><TableCell><span className="flex items-center gap-3"><Avatar name={team.initials} size="sm" /><span className="font-medium">{team.name}</span></span></TableCell><TableCell><Badge variant={index === 1 ? 'success' : index === 2 ? 'warning' : 'info'}>{team.status}</Badge></TableCell><TableCell className="text-muted">Open · demo</TableCell></TableRow>)}</TableBody></Table></Card>
            </PreviewSection>

            <PreviewSection description="Navigasi dengan panah kiri/kanan, Home, End, dan Tab." title="Tabs">
              <Card><CardContent><Tabs defaultValue="ringkasan" items={[{ value: 'ringkasan', label: 'Ringkasan', content: 'Konten ringkasan contoh untuk memperlihatkan panel aktif.' }, { value: 'peserta', label: 'Peserta', content: 'Daftar peserta demo akan tampil pada panel ini.' }, { value: 'jadwal', label: 'Jadwal', content: 'Jadwal demo akan tampil pada panel ini.' }]} /></CardContent></Card>
            </PreviewSection>

            <PreviewSection description="Dialog native menjaga fokus, dapat ditutup dengan Escape, backdrop, atau tombol close." title="Dialog">
              <Card><CardContent className="flex flex-wrap items-center justify-between gap-4"><div><p className="font-medium">Dialog konfirmasi (demo)</p><p className="mt-1 text-sm text-muted">Fokus kembali ke tombol pemicu saat ditutup.</p></div><Button onClick={() => setDialogOpen(true)}>Buka dialog</Button></CardContent></Card>
              <Dialog description="Dialog ini hanya contoh interaksi UI dan tidak menyimpan data." footer={<div className="flex justify-end gap-2"><Button onClick={() => setDialogOpen(false)} variant="ghost">Batal</Button><Button onClick={() => { setDialogOpen(false); showToast('Aksi demo berhasil ditampilkan.', 'success') }}>Konfirmasi demo</Button></div>} onClose={() => setDialogOpen(false)} open={dialogOpen} title="Konfirmasi demo"><p className="text-sm leading-6 text-slate-300">Gunakan dialog untuk keputusan yang perlu perhatian pengguna sebelum melanjutkan.</p></Dialog>
            </PreviewSection>

            <PreviewSection description="Menu dapat dibuka, dinavigasi dengan panah, ditutup dengan Escape atau klik di luar." title="Dropdown">
              <Card><CardContent><DropdownMenu items={[{ label: 'Lihat detail demo', onSelect: () => showToast('Menu detail dipilih.', 'info') }, { label: 'Salin tautan demo', onSelect: () => showToast('Tautan demo siap disalin.', 'success') }]} label="Aksi demo" /></CardContent></Card>
            </PreviewSection>

            <PreviewSection description="Feedback success, error, warning, dan info melalui provider sederhana." title="Toast">
              <Card><CardContent className="flex flex-wrap gap-2">{[['success', 'Berhasil'], ['error', 'Terjadi kendala'], ['warning', 'Perlu perhatian'], ['info', 'Informasi demo']].map(([variant, label]) => <Button key={variant} onClick={() => showToast(`${label}: notifikasi demo.`, variant)} variant={variant === 'error' ? 'danger' : 'outline'}>{label}</Button>)}</CardContent></Card>
            </PreviewSection>
          </div>

          <aside className="space-y-6">
            <PreviewSection description="Variasi komponen pada state pemuatan." title="Loading">
              <Card><CardContent className="space-y-5"><div className="flex items-center gap-3"><Spinner /><span className="text-sm text-muted">Memuat daftar demo</span></div><div className="space-y-2"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-4/5" /></div><div className="flex items-center gap-2"><Spinner size="sm" /><span className="text-xs text-muted">Memproses aksi demo</span></div></CardContent></Card>
            </PreviewSection>
            <Card><CardHeader><CardTitle>Prinsip komponen</CardTitle><p className="text-sm text-muted">Fondasi untuk fase berikutnya.</p></CardHeader><CardContent><ul className="space-y-3 text-sm text-slate-300"><li className="flex gap-2"><span className="text-green-400">✓</span>Token warna dipakai konsisten.</li><li className="flex gap-2"><span className="text-green-400">✓</span>Kontrol mendukung keyboard.</li><li className="flex gap-2"><span className="text-green-400">✓</span>Layout responsif dari mobile.</li><li className="flex gap-2"><span className="text-green-400">✓</span>Semua isi hanya contoh UI.</li></ul></CardContent></Card>
          </aside>
        </div>
        <p className="mt-10 border-t border-border pt-5 text-center text-xs text-muted">TarkamPro · UI foundation preview · data demo statis</p>
      </ContentContainer>
    </AppShell>
  )
}

export { UIPreviewPage }
