# 🚀 Stok Yönetim Modülü (Vite + React)

## 📌 Genel Bakış

Bu proje, aşağıdaki teknolojilerle geliştirilmiş bir **Stok Yönetim Dashboard** uygulamasıdır:

- React (Vite)
- TypeScript
- TanStack Table
- Zod
- TailwindCSS
- Shadcn (Opsiyonel)

Uygulamanın kullanıcıya sunacakları:

- Stok listesini görüntüleme
- Filtreleme ve arama
- Sıralama ve sayfalama
- Yeni stok ekleme, güncelleme ve silme

---

## 🧱 Kullanılan Teknolojiler

- React 18+
- Vite
- TypeScript
- TanStack Table
- Zod

---

## 📊 Özellikler

### ✅ Veri Tablosu

- Dinamik kolon yapısı
- Sıralama (adet, tarih)
- Sayfalama (10 / 20 / 30)

### 🔍 Filtreleme

- Arama (productName + sku)
- Depo filtresi (warehouse)
- Durum filtresi (IN / OUT)
- Tarih aralığı filtresi

### ➕ CRUD İşlemleri

- Yeni stok ekleme (modal)
- Stok güncelleme
- Stok silme (alert)
- Form doğrulama (Zod)

### ⚡ Performans

- Filtreleme ve sıralama için useMemo kullanımı
- Debounce edilmiş arama
- Minimum yeniden render

---

## 📁 Proje Yapısı

```
src/
 ├─ components/
 │   ├─ table/
 │   ├─ filters/
 │   ├─ modal/
 │
 ├─ hooks/
 ├─ types/
 ├─ data/
 ├─ schemas/
 └─ pages/
```

---

## 🧠 Temel Kararlar

### 1. Client-side Veri Yönetimi

Tüm veriler, backend simülasyonu yapmak amacıyla client tarafında yönetilmektedir. Mock data olarak verilen fonksiyonu ve type'ı doğru klasörleme geliştiricinin sorumluluğundadır.

### 2. Sorumlulukların Ayrılması (Separation of Concerns)

- UI componentleri ayrıştırılmıştır
- İş mantığı (business logic) custom hook’lar ile yönetilir

### 3. Ölçeklenebilir Table Mimarisi

Tablo, tekrar kullanılabilir (generic) bir yapı olarak tasarlanmıştır.

---

## 🔥 Gelişmiş Özellikler

- URL query senkronizasyonu
- Dark mode desteği
- CSV export

---

## 🧪 Edge Case’ler

- Boş veri durumu (empty state)
- Geçersiz form girişleri
- Büyük veri performansı

---

## 🎯 Değerlendirme Kriterleri

- Kod yapısı ve okunabilirlik
- Yeniden kullanılabilirlik
- Performans optimizasyonları
- Kullanıcı deneyimi (UX)
