import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2, Plus, Trash2, Edit2, LogOut } from "lucide-react";
import { useLocation } from "wouter";

const ADMIN_PASSWORD = "Laline1812@";

export default function Admin() {
  const [location, navigate] = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCode, setEditingCode] = useState<string | null>(null);

  const { data: products = [], isLoading, refetch } = trpc.products.list.useQuery();
  const createMutation = trpc.products.create.useMutation();
  const updateMutation = trpc.products.update.useMutation();
  const deleteMutation = trpc.products.delete.useMutation();

  const [formData, setFormData] = useState({
    code: "",
    name: "",
    monk: "",
    temple: "",
    type: "",
    material: "",
    province: "",
    year: "",
    category: "",
    image: "",
    lineUrl: "",
    isFeatured: false,
    isNew: false,
    isHotDeal: false,
    isPromotion: false,
  });

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPassword("");
    } else {
      alert("รหัสผ่านไม่ถูกต้อง");
      setPassword("");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword("");
  };

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="bg-[#1a1a1a] border border-[#333] rounded-lg p-8 max-w-md w-full mx-4">
          <h1 className="text-[#f0e8d8] text-2xl font-bold mb-6 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            Admin Dashboard
          </h1>
          <div className="space-y-4">
            <div>
              <label className="block text-[#f0e8d8] text-sm mb-2">รหัสผ่าน</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleLogin()}
                className="bg-[#0a0a0a] border-[#333] text-[#f0e8d8]"
                placeholder="กรุณากรอกรหัสผ่าน"
              />
            </div>
            <Button onClick={handleLogin} className="w-full btn-gold">
              เข้าสู่ระบบ
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handleAddProduct = async () => {
    if (!formData.code || !formData.name) {
      alert("กรุณากรอก Code และ Name");
      return;
    }

    try {
      if (editingCode) {
        await updateMutation.mutateAsync({ ...formData, code: editingCode });
      } else {
        await createMutation.mutateAsync(formData);
      }
      setFormData({
        code: "",
        name: "",
        monk: "",
        temple: "",
        type: "",
        material: "",
        province: "",
        year: "",
        category: "",
        image: "",
        lineUrl: "",
        isFeatured: false,
        isNew: false,
        isHotDeal: false,
        isPromotion: false,
      });
      setEditingCode(null);
      setIsDialogOpen(false);
      refetch();
    } catch (error) {
      console.error("Error:", error);
      alert("เกิดข้อผิดพลาด");
    }
  };

  const handleEdit = (product: any) => {
    setFormData({
      ...product,
      isFeatured: product.isFeatured === 1,
      isNew: product.isNew === 1,
      isHotDeal: product.isHotDeal === 1,
      isPromotion: product.isPromotion === 1,
    });
    setEditingCode(product.code);
    setIsDialogOpen(true);
  };

  const handleDelete = async (code: string) => {
    if (confirm("ยืนยันการลบสินค้านี้?")) {
      try {
        await deleteMutation.mutateAsync({ code });
        refetch();
      } catch (error) {
        console.error("Error:", error);
        alert("เกิดข้อผิดพลาด");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20 pb-12">
      <div className="container mx-auto px-4 max-w-[1280px]">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-[#f0e8d8] text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
            Admin Dashboard
          </h1>
          <div className="flex gap-3">
            <Button onClick={() => setIsDialogOpen(true)} className="btn-gold flex items-center gap-2">
              <Plus className="w-4 h-4" /> เพิ่มสินค้า
            </Button>
            <Button onClick={handleLogout} className="border border-[#c9a227] text-[#c9a227] hover:bg-[#c9a227]/10 flex items-center gap-2">
              <LogOut className="w-4 h-4" /> ออกจากระบบ
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-[#c9a227]" />
          </div>
        ) : (
          <div className="overflow-x-auto bg-[#1a1a1a] rounded-lg border border-[#333]">
            <table className="w-full text-sm text-[#f0e8d8]">
              <thead className="bg-[#0a0a0a] border-b border-[#333]">
                <tr>
                  <th className="px-4 py-3 text-left">Code</th>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Monk</th>
                  <th className="px-4 py-3 text-left">Category</th>
                  <th className="px-4 py-3 text-center">Flags</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product: any) => (
                  <tr key={product.code} className="border-b border-[#222] hover:bg-[#0a0a0a]/50">
                    <td className="px-4 py-3 text-[#c9a227]">{product.code}</td>
                    <td className="px-4 py-3">{product.name}</td>
                    <td className="px-4 py-3 text-[#f0e8d8]/70">{product.monk || "-"}</td>
                    <td className="px-4 py-3 text-[#f0e8d8]/70">{product.category || "-"}</td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex justify-center gap-1">
                        {product.isFeatured === 1 && <span className="text-xs bg-[#c9a227] text-[#0a0a0a] px-2 py-1 rounded">F</span>}
                        {product.isNew === 1 && <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">N</span>}
                        {product.isHotDeal === 1 && <span className="text-xs bg-red-600 text-white px-2 py-1 rounded">H</span>}
                        {product.isPromotion === 1 && <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">P</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex justify-center gap-2">
                        <button onClick={() => handleEdit(product)} className="text-[#c9a227] hover:text-[#e8a020]">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(product.code)} className="text-red-500 hover:text-red-400">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-[#1a1a1a] border border-[#333] text-[#f0e8d8] max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#f0e8d8]" style={{ fontFamily: "'Playfair Display', serif" }}>
              {editingCode ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">Code *</label>
                <Input
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  disabled={!!editingCode}
                  className="bg-[#0a0a0a] border-[#333] text-[#f0e8d8]"
                  placeholder="MHT-25343"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Name *</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-[#0a0a0a] border-[#333] text-[#f0e8d8]"
                  placeholder="ชื่อสินค้า"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                value={formData.monk}
                onChange={(e) => setFormData({ ...formData, monk: e.target.value })}
                className="bg-[#0a0a0a] border-[#333] text-[#f0e8d8]"
                placeholder="เกจิ"
              />
              <Input
                value={formData.temple}
                onChange={(e) => setFormData({ ...formData, temple: e.target.value })}
                className="bg-[#0a0a0a] border-[#333] text-[#f0e8d8]"
                placeholder="วัด"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="bg-[#0a0a0a] border-[#333] text-[#f0e8d8]"
                placeholder="ประเภท"
              />
              <Input
                value={formData.material}
                onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                className="bg-[#0a0a0a] border-[#333] text-[#f0e8d8]"
                placeholder="เนื้อ"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                value={formData.province}
                onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                className="bg-[#0a0a0a] border-[#333] text-[#f0e8d8]"
                placeholder="จังหวัด"
              />
              <Input
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                className="bg-[#0a0a0a] border-[#333] text-[#f0e8d8]"
                placeholder="ปี"
              />
            </div>

            <Input
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="bg-[#0a0a0a] border-[#333] text-[#f0e8d8]"
              placeholder="หมวดหมู่"
            />

            <Input
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="bg-[#0a0a0a] border-[#333] text-[#f0e8d8]"
              placeholder="Image URL"
            />

            <Input
              value={formData.lineUrl}
              onChange={(e) => setFormData({ ...formData, lineUrl: e.target.value })}
              className="bg-[#0a0a0a] border-[#333] text-[#f0e8d8]"
              placeholder="LINE URL"
            />

            <div className="grid grid-cols-2 gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm">Featured</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isNew}
                  onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm">New</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isHotDeal}
                  onChange={(e) => setFormData({ ...formData, isHotDeal: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm">Hot Deal</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isPromotion}
                  onChange={(e) => setFormData({ ...formData, isPromotion: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm">Promotion</span>
              </label>
            </div>

            <div className="flex gap-3 pt-4">
              <Button onClick={handleAddProduct} className="btn-gold flex-1">
                {editingCode ? "บันทึกการแก้ไข" : "เพิ่มสินค้า"}
              </Button>
              <Button
                onClick={() => {
                  setIsDialogOpen(false);
                  setEditingCode(null);
                  setFormData({
                    code: "",
                    name: "",
                    monk: "",
                    temple: "",
                    type: "",
                    material: "",
                    province: "",
                    year: "",
                    category: "",
                    image: "",
                    lineUrl: "",
                    isFeatured: false,
                    isNew: false,
                    isHotDeal: false,
                    isPromotion: false,
                  });
                }}
                className="flex-1 border border-[#c9a227] text-[#c9a227] hover:bg-[#c9a227]/10"
              >
                ยกเลิก
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
