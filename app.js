// NEXORA by AXIRON — Management & POS Two-Workspace App (ID / EN)
// Isolated localStorage namespace: NEXORA_UI_MOCK_ONLY (zero network calls)

(function () {
  const STORAGE_KEY = "NEXORA_UI_MOCK_ONLY";

  const I18N = {
    id: {
      brandSub: "by AXIRON • Sistem Toko",
      wsMgmt: "Manajemen", wsPos: "Kasir (POS)",
      wsMgmtTitle: "Ruang Manajemen", wsPosTitle: "Ruang Kasir (POS)",
      roleOwner: "Peran: Pemilik / Pengelola", roleAdmin: "Peran: Admin / Gudang", roleCashier: "Peran: Kasir Harian",
      roleOwnerShort: "Pemilik / Pengelola", roleAdminShort: "Admin / Gudang", roleCashierShort: "Kasir Harian",
      mockBanner: "MODE SIMULASI • TANPA SERVER", btnReset: "Atur Ulang Data",
      footTitle: "Penyimpanan Lokal Aktif", footDesc: "Data simulasi terpisah tanpa koneksi internet maupun server luar.",
      navDashboard: "Ringkasan Toko", navInventory: "Persediaan & Area", navReservations: "Pesanan Ditahan",
      navReconcile: "Pemeriksaan Pembayaran", navPurchasing: "Pembelian & Retur", navCustomers: "Daftar Pelanggan",
      navFinance: "Keuangan & Pembukuan", navAssets: "Daftar Aset Toko", navReports: "Laporan & Audit",
      navSettings: "Pengguna & Pengaturan",
      navPosCheckout: "Kasir & Keranjang", navPosShift: "Sesi Kasir & Shift", navPosHistory: "Riwayat & Retur",
      welcomeTitle: "Selamat Datang di NEXORA",
      welcomeSub: "Kelola persediaan, pemasok, keuangan, pesanan ditahan, dan kasir dari satu aplikasi terpadu.",
      quickToPos: "Buka Ruang Kasir", quickToInv: "Lihat Persediaan",
      kpiTotalSku: "Total Jenis Barang", kpiSellable: "Stok Siap Dijual", kpiReserved: "Stok Ditahan",
      kpiQuarantine: "Barang Rusak / Dipisahkan", kpiNetSales: "Omzet Bersih Hari Ini",
      recentActivity: "Aktivitas Terbaru", recentSales: "Penjualan Terbaru", viewAll: "Lihat Semua",
      colTime: "Waktu", colActivity: "Aktivitas", colTarget: "Objek", colResult: "Hasil",
      colReceiptNo: "No. Nota", colPayment: "Pembayaran", colStatus: "Status", colTotal: "Total",
      colNetTotal: "Total Bersih", colSku: "Kode Barang", colProdName: "Nama Barang", colUnit: "Satuan",
      colArea: "Area Penyimpanan", colPrice: "Harga Satuan", colPhysical: "Stok Fisik", colReserved: "Ditahan",
      colAvail: "Tersedia Dijual", colAction: "Tindakan", colOrderCust: "Pesanan & Pemesan",
      colOrderNo: "No. Pesanan", colAmount: "Nominal", colPayStatus: "Status Bayar",
      colSupplier: "Pemasok", colDocNo: "No. Surat Jalan", colCost: "Harga Modal",
      colCustName: "Nama", colPhone: "Telepon", colNote: "Keterangan",
      colAssetName: "Nama Aset", colCondition: "Kondisi", colValue: "Nilai", colSold: "Terjual",
      colRole: "Peran", colAccess: "Hak Akses", colCustomer: "Pelanggan",
      transferTitle: "Pindah Stok Antar Area",
      transferSub: "Pindahkan cadangan dari Gudang Utama ke Rak Kasir, atau pisahkan barang rusak. Barang dari Area Barang Rusak hanya dapat kembali melalui tombol pemulihan khusus.",
      lblProduct: "Pilih Barang", lblFromArea: "Area Asal", lblToArea: "Area Tujuan", lblQty: "Jumlah",
      lblStaffNote: "Catatan Petugas", phTransferNote: "Pengisian rak depan...", btnRunTransfer: "Jalankan Pindah Stok",
      locPos: "Rak Kasir", locGud: "Gudang Utama", locQrn: "Area Barang Rusak",
      invTableTitle: "Persediaan & Area Penyimpanan",
      invTableSub: "Barang di Area Barang Rusak selalu berjumlah 0 pada kolom Tersedia Dijual.",
      btnReceive: "+ Terima Barang Masuk", btnAddProd: "+ Tambah Barang Baru",
      phSearchProd: "Cari kode atau nama barang...",
      optAllStatus: "Semua Status Barang", optAllAreas: "Semua Area", optAllResults: "Semua Hasil",
      lblSellable: "Siap Jual", lblBundle: "Paket", lblQuarantine: "Rusak / Dipisahkan",
      resFormTitle: "Buat Pesanan Ditahan Baru",
      resFormSub: "Setiap pesanan hanya mengambil stok dari satu area penyimpanan dan harus terpenuhi seluruhnya.",
      lblCustomerReq: "Nama Pemesan / Instansi *", phResCustomer: "Contoh: Ibu Sari / Toko Berkah",
      lblPhoneReq: "Nomor Telepon / WhatsApp *", phResPhone: "Contoh: 081234567890",
      lblBatchOpt: "Catatan Batch / Referensi (Opsional)", phResBatch: "Contoh: Kode Batch A1",
      lblDueOpt: "Batas Waktu Tunggu (Opsional)", lblSourceArea: "Area Penyimpanan Asal", lblQuickSearch: "Cari Cepat Barang",
      btnSaveRes: "Simpan Pesanan Ditahan", resListTitle: "Daftar Pesanan Ditahan",
      recTitle: "Pemeriksaan Pembayaran Terlambat",
      recSub: "Pembayaran yang diterima setelah batas waktu pesanan habis tidak memotong stok secara otomatis.",
      btnSimLate: "Uji Pembayaran Terlambat",
      purTitle: "Pemasok & Penerimaan Barang Masuk",
      purSub: "Catat pemasok dan setiap barang masuk ke Gudang Utama atau Rak Kasir beserta harga modalnya.",
      custAddTitle: "Tambah Pelanggan", custListTitle: "Daftar Pelanggan Terdaftar",
      lblCustName: "Nama Pelanggan / Instansi *", phCustName: "Nama lengkap pelanggan",
      lblAddress: "Alamat / Catatan (Opsional)", btnSaveCust: "Simpan Pelanggan",
      finCashIn: "Pemasukan Penjualan Bersih", finPurchase: "Belanja Barang Masuk",
      finExpense: "Biaya Operasional", finNet: "Selisih Bersih Arus Kas",
      expAddTitle: "Catat Biaya Operasional", expListTitle: "Riwayat Biaya Operasional",
      lblExpTitle: "Keterangan Biaya *", phExpTitle: "Listrik / Plastik / Kebersihan", lblAmount: "Nominal (Rp) *",
      btnSaveExp: "Catat Biaya",
      assetAddTitle: "Tambah Aset Toko", assetSub: "Dipisahkan dari stok barang dagangan agar pencatatan inventaris tetap rapi.",
      assetListTitle: "Daftar Aset Toko", lblAssetName: "Nama Aset *", phAssetName: "Lemari Pendingin / Timbangan",
      lblAssetCond: "Kondisi", condGood: "Baik", condService: "Perlu Perawatan", lblAssetVal: "Perkiraan Nilai (Rp)",
      btnSaveAsset: "Simpan Aset",
      repTopTitle: "5 Barang Terlaris", repLowTitle: "Stok Menipis di Rak Kasir (Placeholder — Pending Owner)",
      auditTitle: "Catatan Aktivitas Lengkap", resSuccess: "Berhasil", resDenied: "Ditolak",
      setTitle: "Pengaturan Sistem & Isolasi Lokal",
      setSub: "Aplikasi berjalan secara lokal tanpa sambungan internet dan tidak mengirim data ke server luar.",
      setModeLbl: "Mode Aplikasi", setModeVal: "Simulasi Lokal", setServerLbl: "Koneksi Server", setServerVal: "Nonaktif",
      setPayRuleLbl: "Aturan Pembayaran", setPayRuleVal: "Wajib Lunas Penuh",
      setLocRuleLbl: "Asal Pesanan Ditahan", setLocRuleVal: "Satu Area Penyimpanan",
      roleMatrixTitle: "Pembagian Peran Pengguna",
      accOwner: "Akses penuh termasuk ubah harga, pulihkan barang rusak, kunci shift, dan atur ulang data.",
      accAdmin: "Kelola persediaan, pindah stok, penerimaan barang masuk, dan pesanan ditahan.",
      accCashier: "Transaksi kasir, lihat persediaan, dan buat pesanan ditahan.",
      posCatalogTitle: "Katalog Barang (Rak Kasir)",
      posCatalogSub: "Pindai kode batang atau klik kartu barang. Barang rusak terkunci otomatis.",
      phBarcode: "Pindai barcode / cari barang (Enter)...",
      cartTitle: "Keranjang Belanja", btnClear: "Kosongkan", lblSelectCustomer: "Pelanggan",
      walkIn: "Pelanggan Umum", lblDiscType: "Jenis Diskon", lblDiscVal: "Nilai Diskon",
      discNone: "Tanpa Diskon", discNom: "Nominal (Rp)", discPct: "Persen (%)",
      sumSubtotal: "Subtotal", sumDiscount: "Diskon", sumTotal: "Total Tagihan", sumChange: "Kembalian",
      lblPayMethod: "Cara Pembayaran", payCash: "Tunai", payCard: "Kartu", payTransfer: "Transfer Bank",
      payEwallet: "Dompet Digital", payCreditDisabled: "Kasbon / Kredit (Nonaktif)",
      creditNote: "Pembayaran harus lunas penuh. Penjualan kredit tidak diaktifkan.",
      lblCashIn: "Uang Diterima (Rp)", btnCheckout: "Selesaikan Pembayaran & Cetak Struk",
      shiftTitle: "Sesi Kasir & Tutup Shift",
      shiftSub: "Selisih kas dicatat sebagai pemeriksaan dan tidak mengubah saldo secara otomatis.",
      lblOpeningFloat: "Modal Awal Laci Kasir (Rp)", shCashSales: "Penjualan Tunai", shNonCashSales: "Penjualan Non-Tunai",
      shCashRefund: "Retur Tunai", shExpected: "Perkiraan Uang di Laci", lblCounted: "Uang Fisik Dihitung (Rp)",
      shDiffLbl: "Selisih Kas", btnCloseShift: "Kunci Rekap Shift", shiftHistTitle: "Riwayat Tutup Kasir",
      histTitle: "Riwayat Transaksi & Retur Penjualan",
      rcvTitle: "Terima Barang Masuk dari Pemasok", btnCancel: "Batal", btnSave: "Simpan",
      lblRetCond: "Kondisi Barang", retGood: "Baik (kembali ke Rak Kasir)", retDamaged: "Rusak (masuk Area Barang Rusak)",
      lblRefundMethod: "Pengembalian Dana", lblRetReason: "Alasan Retur *", btnProcessRet: "Proses Retur",
      lblBrand: "Merek (Opsional)", lblInitPos: "Stok Awal Rak Kasir", lblInitGud: "Stok Awal Gudang Utama",
      lblImage: "Gambar / Foto Barang", btnRemoveImg: "Hapus Gambar",
      receiptTitle: "Pratinjau Struk Pembayaran", btnPrint: "Cetak Struk", btnClose: "Tutup",
      statusPaid: "Tercatat Lunas", statusPartialRet: "Diretur Sebagian", statusFullRet: "Dibatalkan / Diretur Penuh",
      statusActiveRes: "Sedang Ditahan", statusConsumedRes: "Sudah Dilunasi", statusReleasedRes: "Dilepaskan",
      btnEditImg: "Ubah / Gambar", btnStockIn: "Stok Masuk", btnToQrn: "Ke Rusak", btnRestore: "Pulihkan",
      btnPay: "Lunasi", btnRelease: "Lepaskan", btnCopy: "Salin Info", btnReturn: "Retur / Batalkan",
      btnRefund: "Kembalikan Dana", btnVerifyManual: "Verifikasi Manual",
      msgOwnerOnly: "Aksi ini hanya dapat dilakukan oleh Pemilik / Pengelola.",
      msgAdminOrOwner: "Aksi ini hanya untuk Admin / Gudang atau Pemilik / Pengelola.",
      msgEmptyCart: "Keranjang masih kosong.",
      msgLockedProd: "Terkunci • Tidak Dijual", msgOutOfStock: "Stok Rak Habis",
      msgNeedFullPay: "Pembayaran harus dilunasi penuh.",
      msgQuarantineBlock: "Barang rusak atau dipisahkan tidak dapat dipesan.",
      msgCartCleared: "Keranjang dikosongkan.",
      ariaOpenMenu: "Buka menu navigasi",
      btnSearchCmd: "Cari Cepat", btnNotif: "Notifikasi",
      simSecRoleNote: "Simulasi Visual: Pembatasan peran di antarmuka bukan pengganti keamanan server / database.",
      simSecTransfer: "Simulasi UI • Bukan validasi backend/RPC",
      simSecSettings: "Catatan: Pembatasan peran pada antarmuka ini hanya simulasi visual, bukan pengganti autentikasi, backend, RPC, atau RLS.",
      recBannerTitle: "Pemulihan Penyimpanan Diperlukan",
      recBannerDesc: "Data tersimpan tidak dapat dibaca. Penulisan otomatis dinonaktifkan agar data asli tidak tertimpa.",
      btnRecInspect: "Lihat Status", btnRecReset: "Pulihkan dengan Data Awal",
      setStorageStatLbl: "Status Penyimpanan",
      maturityTitle: "Status Kematangan Modul & Keputusan",
      maturitySub: "Menunjukkan kesiapan fitur secara transparan. Status simulasi antarmuka berbeda dari implementasi atau verifikasi produksi.",
      matActive: "Active (Mock)", matProposed: "Proposed", matPlanned: "Planned", matPending: "Pending Owner",
      matUiMock: "UI Mockup Available",
      colMatItem: "Modul / Aturan", colMatStage: "Tahap", colMatNote: "Keterangan",
      matRowCore: "Persediaan, Pesanan Ditahan, Kasir (POS)",
      matNoteCore: "Tersedia di simulasi lokal; belum terhubung ke server/database.",
      matRowCosting: "Rumus Harga Pokok Rata-rata (DEC-04)",
      matNoteCosting: "Menunggu keputusan Owner sebelum dikunci.",
      matRowLoyalty: "Program Loyalitas Pelanggan",
      matNotePlanned: "Direncanakan untuk tahap pengembangan berikutnya.",
      matRowTax: "Konfigurasi Pajak / PPN Otomatis",
      matNoteTax: "Belum aktif; menunggu kebijakan perpajakan Owner.",
      matRowVisual: "Verifikasi Visual 07, 12, dan 27",
      matNoteVisual: "Verifikasi terhadap dokumen desain utama belum selesai.",
      mNavHome: "Beranda", mNavStock: "Stok", mNavPos: "Kasir", mNavMore: "Menu",
      launcherTitle: "Semua Modul NEXORA", phSearchModule: "Cari modul atau menu...",
      notifTitle: "Notifikasi & Ringkasan",
      cmdTitle: "Pencarian Cepat & Perintah (Simulasi Lokal)",
      phCmdSearch: "Ketik nama menu, kode barang, atau tindakan...",
      drawerTitle: "Panel Detail",
      msgCartActiveSwitch: "Keranjang kasir masih berisi barang dan tetap disimpan saat berpindah ke Manajemen.",
      msgRecoveryBlocked: "Mode pemulihan aktif: penulisan otomatis ditolak untuk melindungi data tersimpan.",
      msgRecoveryOk: "Pemulihan penyimpanan berhasil dan telah diverifikasi.",
      msgRecoveryFail: "Pemulihan gagal; status RECOVERY_REQUIRED dipertahankan tanpa menimpa data asli.",
      hubTitle: "Akses Cepat Modul Manajemen",
      hubSub: "Navigasi langsung ke modul utama tanpa duplikasi tampilan.",
      matBuildLabel: "1.6.6-pdf-align",
      footBadgeSub: "Sistem Retail Cerdas • Lokal",
      storeNameMock: "Toko Utama",
      repPageTitle: "Laporan & Analitik",
      btnExportCsv: "Ekspor CSV", btnPrintRep: "Cetak Laporan", btnRefresh: "Muat Ulang",
      repTabSales: "Analitik Penjualan", repTabTx: "Laporan Transaksi", repTabStock: "Laporan Stok",
      repTabBuy: "Laporan Pembelian", repTabFin: "Laporan Keuangan", repTabCust: "Analitik Pelanggan",
      repCatLbl: "Kategori", repTotalSales: "Total Penjualan", repMarginPct: "Margin Laba",
      repTrendDaily: "Tren Penjualan Harian", repByCatTitle: "Penjualan per Kategori",
      repDetailTitle: "Detail Analitik & Insight", repStoreTitle: "Kinerja Toko / Cabang",
      invDonutTitle: "Komposisi Status Persediaan",
      purKpiSup: "Total Pemasok", purKpiDocs: "Dokumen Penerimaan (RCV)", purKpiUnits: "Total Unit Masuk",
      custKpiActive: "Pernah Bertransaksi", custKpiSpend: "Total Belanja Tercatat", custKpiTier: "Tier / Poin Loyalitas",
      custDonutTitle: "Segmentasi Pelanggan (Simulasi Lokal)",
      mdSub: "Pusat referensi katalog produk, kategori, satuan, daftar harga, dan area penyimpanan.",
      mdKpiNoImg: "Produk Tanpa Foto",
      mdTabCatalog: "Katalog Produk", mdTabCat: "Kategori", mdTabUnit: "Satuan (Unit)", mdTabPrice: "Daftar Harga", mdTabArea: "Area Penyimpanan",
      lblSellPrice: "Harga Jual Satuan (Rp) *",
      trHistTitle: "Riwayat Pemindahan Barang",
      finDonutTitle: "Komposisi Arus Kas (Simulasi Lokal)",
      btnExportJson: "Ekspor Data (JSON)",
      btnImportJson: "Impor Data (JSON)",
      lblDueShort: "Batas Waktu",
      noteResDecRules: "DEC-01: 1 area asal • DEC-02: wajib lunas penuh • DEC-03: bayar terlambat masuk rekonsiliasi.",
      noteLoyPending: "LOY-01 (Program Loyalitas): Direncanakan / Menunggu Keputusan Owner.",
      lblSalesRetShort: "Retur Penjualan",
      lblPurRefShort: "Ref. Retur Pembelian",
      lblRcvDocs: "Dokumen RCV",
      lblReadyShort: "Siap",
      noteQrnInvariant: "Invarian karantina: tersedia dijual selalu 0.",
      purFlowTitle: "Alur Pembelian & Daftar Pemasok (Visual 02 & 17)",
      purFlowSub: "Ringkasan pemasok dan status dokumen penerimaan (simulasi lokal).",
      poStep1: "1. Draft PO", poStep2: "2. Diterima (RCV)", poStep3: "3. Verifikasi", poStep4: "4. Retur Ref. (DEC-04)",
      finAccCash: "Kas Laci Kasir (Simulasi)", finAccBank: "Bank / QRIS / Non-Tunai (Simulasi)", finAccTax: "Pajak / PPN 11% (Placeholder)",
      repAnalyticsTitle: "Analitik Penjualan per Metode Bayar (Visual 23)",
      phAuditSearch: "Cari aktivitas / objek...",
      btnStockCard: "Kartu Stok",
      p4Title: "Shell Kebijakan Menunggu Keputusan Owner (Fase 4)",
      p4Sub: "Tampilan nonaktif / read-only sesuai baseline 32 visual. Tidak mengunci rumus atau kebijakan bisnis.",
      p5Title: "Blueprint Ruang Lingkup Masa Depan (Fase 5 — Out of MVP)",
      p5Sub: "Ditampilkan sebagai referensi arsitektur visual saja; tidak aktif dalam build lokal.",
      flowTitle: "Alur Operasional End-to-End (Visual 12)",
      flowSub: "Klik salah satu tahap untuk langsung menuju modul utamanya.",
      flowBadge: "Diagram Lokal",
      flowMaster: "Master & SKU", flowMasterSub: "Produk & area",
      flowBuy: "Pembelian", flowBuySub: "Terima barang",
      flowInv: "Persediaan", flowInvSub: "Saldo & mutasi",
      flowRes: "Reservasi", flowResSub: "DEC-01 / 02 / 03",
      flowPos: "Kasir (POS)", flowPosSub: "Jendela terpisah",
      flowFin: "Keuangan", flowFinSub: "Kas & biaya",
      flowRep: "Laporan", flowRepSub: "Hanya baca",
      btnMarkRead: "Tandai Dibaca",
      catAllShort: "Semua", catStock: "Stok", catOrder: "Pesanan", catSystem: "Sistem",
      phHistSearch: "Cari nota / pelanggan...", optAllMethods: "Semua Metode",
      mCartItems: "item", mJumpCart: "Lihat Keranjang",
      cmdGrpMod: "Modul", cmdGrpSku: "Produk", cmdGrpCust: "Pelanggan", cmdGrpSale: "Transaksi",
      btnDetail: "Detail",
      dashViewOps: "Ringkasan Operasional",
      dashViewExec: "Ringkasan Eksekutif",
      lowStockPlaceholderBadge: "Batas stok menipis: default demo (Placeholder — Pending Owner)",
      execTitle: "Ringkasan Eksekutif (Hanya Baca)",
      execSub: "Berbagi sumber data lokal dengan Ringkasan Operasional tanpa duplikasi state.",
      execPeriodLbl: "Periode",
      execPeriodToday: "Hari Ini",
      execPeriod7d: "7 Hari Terakhir",
      execPeriodAll: "Semua Data",
      execRevLbl: "Omzet Bersih",
      execTxLbl: "Jumlah Transaksi",
      execAvgLbl: "Rata-rata Nota",
      execRiskLbl: "Item Berisiko (Stok Tipis)",
      execMarginLbl: "Margin / Laba Kotor",
      execMarginNote: "Menunggu keputusan DEC-04",
      execCatTitle: "Komposisi Kategori Produk",
      execReadOnlyHint: "Hanya baca",
      execRiskTitle: "Risiko Stok Menipis",
      posViewStd: "Tampilan Standar",
      posViewCompact: "Tampilan Kompak",
      posSyncBadge: "Sinkronisasi lokal aktif (best-effort)",
      posLeaseWarn: "Jendela kasir lain sedang terbuka. Koordinasi tulis bersifat best-effort pada penyimpanan lokal (bukan transaksi atomik database).",
      sumTaxPlaceholder: "Pajak / PPN 11% (Placeholder — Pending Owner)",
      tlCreated: "Pesanan Ditahan Dibuat",
      tlSingleLoc: "Validasi satu area asal (DEC-01)",
      tlPayment: "Pelunasan Penuh (DEC-02)",
      tlLate: "Pemeriksaan Pembayaran Terlambat (DEC-03)",
      tlPendingNote: "Menunggu pelunasan penuh",
      tlDoneNote: "Sudah dilunasi",
      tlReleasedNote: "Pesanan dilepas kembali",
      mockLocNote: "ID area (POS-A1/GUD-A1/QRN-A1) hanya simulasi antarmuka, bukan skema final.",
      hubInvDesc: "Katalog, saldo & pindah stok",
      hubResDesc: "Manajemen penjualan (tahanan)",
      hubRecDesc: "Pembayaran terlambat (manual)",
      hubPurDesc: "Barang masuk & retur pembelian",
      hubCustDesc: "Data pelanggan (Loyalitas: Planned)",
      hubFinDesc: "Arus kas & biaya operasional",
      hubAssetDesc: "Terpisah dari stok dagangan",
      hubRepDesc: "Tampilan hanya baca",
      matDec04Short: "DEC-04: Pending Owner",
      matSalesModule: "Sales Management",
      matDec03Short: "DEC-03: Pemeriksaan Manual",
      btnAddPurRet: "+ Catat Retur Pembelian",
      colDocId: "No. Penerimaan",
      purRetTitle: "Referensi Retur Pembelian (Terpisah dari Retur Penjualan)",
      purRetSub: "Hanya mencatat draf/referensi dokumen pada simulasi lokal. Tidak memotong stok, Keuangan, HPP, atau valuasi persediaan secara otomatis.",
      colPrId: "No. Referensi",
      colSourceRcv: "Asal Penerimaan",
      colDecisionStatus: "Keputusan",
      colActor: "Pencatat",
      colAuditRef: "Ref. Audit",
      custLoyaltySub: "Program loyalitas & keanggotaan belum aktif pada simulasi ini.",
      matLoyaltyPlanned: "Loyalty & Membership: Planned",
      matTaxPending: "Pajak / PPN: Pending Owner",
      matAssetSep: "Terpisah dari Stok Dagangan",
      repReadOnlySub: "Ringkasan laporan dan audit bersifat hanya baca (read-only) dari data simulasi lokal.",
      matReadOnly: "Hanya Baca (Read-Only)",
      setBuildLbl: "Identitas Build",
      prModalTitle: "Catat Referensi Retur Pembelian",
      prImpactNotice: "Catatan simulasi lokal saja: tidak mengubah stok, Keuangan, HPP, atau valuasi persediaan. Status \"RECORDED\" bukan persetujuan atau eksekusi retur bisnis.",
      lblSourceRcvReq: "Dokumen Penerimaan Asal *",
      lblPrStatus: "Status Catatan",
      prStatusDraft: "DRAFT (Draf Awal)",
      prStatusRecorded: "RECORDED (Tercatat di UI Mock)",
      lblProductReq: "Barang *",
      lblPrQtyReq: "Jumlah Retur Referensi *",
      lblPrNote: "Catatan / Alasan (Opsional)",
      phPrNote: "Contoh: Kemasan rusak saat pengiriman pemasok",
      btnPrSave: "Simpan Referensi",
      msgPrNoReceiving: "Belum ada dokumen penerimaan barang. Catat barang masuk terlebih dahulu.",
      msgPrInvalidRcv: "Dokumen penerimaan asal tidak valid.",
      msgPrInvalidSku: "Barang tidak ditemukan.",
      msgPrInvalidQty: "Jumlah retur referensi harus berupa angka lebih dari 0.",
      msgPrSkuMismatch: "Barang retur harus sesuai dengan barang pada dokumen penerimaan asal.",
      msgPrQtyExceeds: "Jumlah retur melebihi sisa kuantitas pada dokumen penerimaan asal.",
      msgPrSaved: "Referensi retur pembelian tersimpan (tanpa perubahan stok/Keuangan/HPP).",
      posPopupBadge: "Jendela Kasir Terpisah",
      btnBackMgmt: "Kembali ke Manajemen",
      dashTrendTitle: "Tren Penjualan 7 Hari Terakhir",
      dashQaTitle: "Aksi Cepat",
      qaPos: "POS (Kasir)", qaPosSub: "Jendela baru",
      qaAddProd: "Tambah Produk", qaAddSub: "Barang baru",
      qaReceive: "Terima Barang", qaRcvSub: "Pemasok masuk",
      qaRes: "Buat Reservasi", qaResSub: "Tahan stok",
      qaMut: "Mutasi Stok", qaMutSub: "Antar area",
      qaRep: "Laporan Harian", qaRepSub: "Hanya baca",
      dashLowTitle: "Peringatan Stok Menipis",
      resKpiActiveLbl: "Pesanan Aktif",
      resKpiRecLbl: "Perlu Rekonsiliasi",
      resKpiDoneLbl: "Sudah Dilunasi",
      resKpiValLbl: "Nilai Pesanan Aktif",
      posCatTitle: "Kategori Produk",
      catAll: "Semua Produk", catStaples: "Bahan Pokok", catDrinks: "Minuman",
      catCare: "Kebersihan & Rumah", catBundle: "Paket / Bundle", catQrn: "Rusak / Terkunci", catOther: "Lainnya",
      msgPosPopupFallback: "Popup diblokir browser — membuka Kasir (POS) di jendela ini.",
      sidePosLaunch: "POS (Kasir)",
      grpSales: "Penjualan",
      grpPurchasing: "Pembelian",
      grpInventory: "Inventory (Stok)",
      grpCustomers: "Pelanggan (CRM)",
      grpFinance: "Keuangan & Kas",
      grpReports: "Laporan & Analitik",
      grpMaster: "Master Data",
      grpTax: "Pajak & Kepatuhan",
      grpSettings: "Pengaturan Sistem",
      subPurReturn: "Retur Pembelian (Ref.)",
      subTransfer: "Pindah Stok Antar Area",
      subLoyalty: "Loyalitas",
      subMasterProd: "Produk & Harga Satuan",
      subTaxMgmt: "Manajemen Pajak",
      subTaxRecap: "Rekap & Rekonsiliasi",
      navHardware: "Perangkat & Hardware",
      navBranches: "Manajemen Cabang"
    },
    en: {
      brandSub: "by AXIRON • Retail System",
      wsMgmt: "Management", wsPos: "POS Cashier",
      wsMgmtTitle: "Management Workspace", wsPosTitle: "POS Workspace",
      roleOwner: "Role: Owner / Manager", roleAdmin: "Role: Admin / Warehouse", roleCashier: "Role: Daily Cashier",
      roleOwnerShort: "Owner / Manager", roleAdminShort: "Admin / Warehouse", roleCashierShort: "Daily Cashier",
      mockBanner: "SIMULATION MODE • NO SERVER", btnReset: "Reset Data",
      footTitle: "Isolated Local Storage", footDesc: "Offline simulation data with zero internet or external server connections.",
      navDashboard: "Store Overview", navInventory: "Inventory & Areas", navReservations: "Held Orders",
      navReconcile: "Payment Reconciliation", navPurchasing: "Purchasing & Returns", navCustomers: "Customers",
      navFinance: "Finance & Ledger", navAssets: "Store Assets", navReports: "Reports & Audit",
      navSettings: "Users & Settings",
      navPosCheckout: "Checkout & Cart", navPosShift: "Shift Close & Cash", navPosHistory: "Transactions & Returns",
      welcomeTitle: "Welcome to NEXORA",
      welcomeSub: "Manage inventory, suppliers, finance, held orders, and point-of-sale from one unified app.",
      quickToPos: "Open POS Workspace", quickToInv: "View Inventory",
      kpiTotalSku: "Total Products", kpiSellable: "Sellable Stock", kpiReserved: "Held Stock",
      kpiQuarantine: "Damaged / Quarantined", kpiNetSales: "Net Sales Today",
      recentActivity: "Recent Activity", recentSales: "Recent Sales", viewAll: "View All",
      colTime: "Time", colActivity: "Activity", colTarget: "Target", colResult: "Result",
      colReceiptNo: "Receipt No.", colPayment: "Payment", colStatus: "Status", colTotal: "Total",
      colNetTotal: "Net Total", colSku: "Item Code", colProdName: "Item Name", colUnit: "Unit",
      colArea: "Storage Area", colPrice: "Unit Price", colPhysical: "Physical", colReserved: "Held",
      colAvail: "Sellable", colAction: "Actions", colOrderCust: "Order & Customer",
      colOrderNo: "Order No.", colAmount: "Amount", colPayStatus: "Payment Status",
      colSupplier: "Supplier", colDocNo: "Delivery Note", colCost: "Unit Cost",
      colCustName: "Name", colPhone: "Phone", colNote: "Notes",
      colAssetName: "Asset Name", colCondition: "Condition", colValue: "Est. Value", colSold: "Sold",
      colRole: "Role", colAccess: "Permissions", colCustomer: "Customer",
      transferTitle: "Transfer Stock Between Areas",
      transferSub: "Move reserve stock from Main Warehouse to Cashier Shelf, or isolate damaged items. Quarantined items require the Restore action.",
      lblProduct: "Select Item", lblFromArea: "From Area", lblToArea: "To Area", lblQty: "Quantity",
      lblStaffNote: "Staff Note", phTransferNote: "Morning shelf refill...", btnRunTransfer: "Run Transfer",
      locPos: "Cashier Shelf", locGud: "Main Warehouse", locQrn: "Quarantine Area",
      invTableTitle: "Inventory & Storage Areas",
      invTableSub: "Items in Quarantine Area always show 0 in the Sellable column.",
      btnReceive: "+ Receive Goods", btnAddProd: "+ Add New Item",
      phSearchProd: "Search code or item name...",
      optAllStatus: "All Statuses", optAllAreas: "All Areas", optAllResults: "All Results",
      lblSellable: "Sellable", lblBundle: "Bundle", lblQuarantine: "Quarantined",
      resFormTitle: "Create New Held Order",
      resFormSub: "Each order draws from a single storage area and must be fulfilled completely.",
      lblCustomerReq: "Customer / Company *", phResCustomer: "e.g., Mrs. Sari / Berkah Store",
      lblPhoneReq: "Phone / WhatsApp *", phResPhone: "e.g., 081234567890",
      lblBatchOpt: "Batch / Reference Note (Optional)", phResBatch: "e.g., Batch A1 / PO Ref",
      lblDueOpt: "Hold Expiry (Optional)", lblSourceArea: "Source Storage Area", lblQuickSearch: "Quick Item Search",
      btnSaveRes: "Save Held Order", resListTitle: "Held Orders List",
      recTitle: "Late Payment Reconciliation",
      recSub: "Payments arriving after hold expiry never deduct stock automatically.",
      btnSimLate: "Simulate Late Payment",
      purTitle: "Suppliers & Goods Receiving",
      purSub: "Record suppliers and every incoming delivery to Main Warehouse or Cashier Shelf with unit cost.",
      custAddTitle: "Add Customer", custListTitle: "Registered Customers",
      lblCustName: "Customer / Company Name *", phCustName: "Full customer name",
      lblAddress: "Address / Note (Optional)", btnSaveCust: "Save Customer",
      finCashIn: "Net Sales Inflow", finPurchase: "Receiving Spend",
      finExpense: "Operating Expenses", finNet: "Net Cash Flow",
      expAddTitle: "Record Operating Expense", expListTitle: "Expense History",
      lblExpTitle: "Expense Description *", phExpTitle: "Electricity / Bags / Cleaning", lblAmount: "Amount (Rp) *",
      btnSaveExp: "Save Expense",
      assetAddTitle: "Add Store Asset", assetSub: "Tracked separately from merchandise inventory for clean accounting.",
      assetListTitle: "Store Assets", lblAssetName: "Asset Name *", phAssetName: "Chiller / Scale / Terminal",
      lblAssetCond: "Condition", condGood: "Good", condService: "Needs Service", lblAssetVal: "Estimated Value (Rp)",
      btnSaveAsset: "Save Asset",
      repTopTitle: "Top 5 Best Sellers", repLowTitle: "Low Stock on Cashier Shelf (Placeholder — Pending Owner)",
      auditTitle: "Full Activity Audit Log", resSuccess: "Success", resDenied: "Denied",
      setTitle: "System Settings & Local Isolation",
      setSub: "Runs completely offline with zero external server connections.",
      setModeLbl: "App Mode", setModeVal: "Local Simulation", setServerLbl: "Server Connection", setServerVal: "Disabled",
      setPayRuleLbl: "Payment Policy", setPayRuleVal: "Full Payment Required",
      setLocRuleLbl: "Order Sourcing", setLocRuleVal: "Single Storage Area",
      roleMatrixTitle: "Role Permission Matrix",
      accOwner: "Full access including price edits, quarantine restore, shift lock, and data reset.",
      accAdmin: "Manage inventory, transfers, goods receiving, and held orders.",
      accCashier: "POS checkout, view inventory, and create held orders.",
      posCatalogTitle: "Item Catalog (Cashier Shelf)",
      posCatalogSub: "Scan barcode or click an item card. Quarantined items are locked.",
      phBarcode: "Scan barcode / search item (Enter)...",
      cartTitle: "Shopping Cart", btnClear: "Clear", lblSelectCustomer: "Customer",
      walkIn: "Walk-in Customer", lblDiscType: "Discount Type", lblDiscVal: "Discount Value",
      discNone: "No Discount", discNom: "Nominal (Rp)", discPct: "Percent (%)",
      sumSubtotal: "Subtotal", sumDiscount: "Discount", sumTotal: "Grand Total", sumChange: "Change",
      lblPayMethod: "Payment Method", payCash: "Cash", payCard: "Card", payTransfer: "Bank Transfer",
      payEwallet: "E-Wallet", payCreditDisabled: "Credit / Pay Later (Disabled)",
      creditNote: "Full payment is required before posting. Credit sales are disabled.",
      lblCashIn: "Cash Received (Rp)", btnCheckout: "Complete Payment & Print Receipt",
      shiftTitle: "Cashier Session & Shift Close",
      shiftSub: "Cash variance is logged for review and never auto-adjusts balances.",
      lblOpeningFloat: "Opening Drawer Float (Rp)", shCashSales: "Cash Sales", shNonCashSales: "Non-Cash Sales",
      shCashRefund: "Cash Refunds", shExpected: "Expected Drawer Cash", lblCounted: "Physical Cash Counted (Rp)",
      shDiffLbl: "Cash Variance", btnCloseShift: "Lock Shift Summary", shiftHistTitle: "Shift Close History",
      histTitle: "Transaction History & Returns",
      rcvTitle: "Receive Goods from Supplier", btnCancel: "Cancel", btnSave: "Save",
      lblRetCond: "Item Condition", retGood: "Good (return to Cashier Shelf)", retDamaged: "Damaged (move to Quarantine)",
      lblRefundMethod: "Refund Method", lblRetReason: "Return Reason *", btnProcessRet: "Process Return",
      lblBrand: "Brand (Optional)", lblInitPos: "Initial Cashier Shelf Qty", lblInitGud: "Initial Main Warehouse Qty",
      lblImage: "Item Photo", btnRemoveImg: "Remove Photo",
      receiptTitle: "Receipt Preview", btnPrint: "Print Receipt", btnClose: "Close",
      statusPaid: "Paid & Posted", statusPartialRet: "Partially Returned", statusFullRet: "Voided / Returned",
      statusActiveRes: "Held", statusConsumedRes: "Settled", statusReleasedRes: "Released",
      btnEditImg: "Edit / Photo", btnStockIn: "Stock In", btnToQrn: "Quarantine", btnRestore: "Restore",
      btnPay: "Settle", btnRelease: "Release", btnCopy: "Copy Info", btnReturn: "Return / Void",
      btnRefund: "Refund", btnVerifyManual: "Verify Manual",
      msgOwnerOnly: "Restricted: This action is for Owner / Manager only.",
      msgAdminOrOwner: "Restricted: This action requires Admin / Warehouse or Owner role.",
      msgEmptyCart: "Cart is empty.",
      msgLockedProd: "Locked • Not for Sale", msgOutOfStock: "Shelf Out of Stock",
      msgNeedFullPay: "Full payment is required.",
      msgQuarantineBlock: "Damaged or quarantined items cannot be reserved.",
      msgCartCleared: "Cart cleared.",
      ariaOpenMenu: "Open navigation menu",
      btnSearchCmd: "Quick Search", btnNotif: "Notifications",
      simSecRoleNote: "Visual Simulation: UI role-gating does not replace server / database security.",
      simSecTransfer: "UI Simulation • Not backend/RPC enforcement",
      simSecSettings: "Note: UI role restrictions are visual simulation only and do not replace authentication, backend, RPC, or RLS.",
      recBannerTitle: "Storage Recovery Required",
      recBannerDesc: "Stored data could not be read. Automatic writes are blocked so original data is not overwritten.",
      btnRecInspect: "View Status", btnRecReset: "Recover with Default Data",
      setStorageStatLbl: "Storage Status",
      maturityTitle: "Module & Decision Maturity Status",
      maturitySub: "Transparent readiness indicators. UI simulation status differs from production implementation or verification.",
      matActive: "Active (Mock)", matProposed: "Proposed", matPlanned: "Planned", matPending: "Pending Owner",
      matUiMock: "UI Mockup Available",
      colMatItem: "Module / Policy", colMatStage: "Stage", colMatNote: "Notes",
      matRowCore: "Inventory, Held Orders, POS Checkout",
      matNoteCore: "Available in local simulation; not connected to backend/database.",
      matRowCosting: "Moving Weighted Average Formula (DEC-04)",
      matNoteCosting: "Pending Owner decision before locking.",
      matRowLoyalty: "Customer Loyalty Program",
      matNotePlanned: "Planned for a future phase.",
      matRowTax: "Automated Tax / VAT Configuration",
      matNoteTax: "Disabled pending Owner tax policy.",
      matRowVisual: "Visual Verification 07, 12, and 27",
      matNoteVisual: "Verification against the master PDF document is still pending.",
      mNavHome: "Home", mNavStock: "Stock", mNavPos: "POS", mNavMore: "Menu",
      launcherTitle: "All NEXORA Modules", phSearchModule: "Search modules or menus...",
      notifTitle: "Notifications & Summary",
      cmdTitle: "Quick Search & Commands (Local Simulation)",
      phCmdSearch: "Type a module name, item code, or action...",
      drawerTitle: "Detail Panel",
      msgCartActiveSwitch: "Your POS cart still has items and remains preserved while viewing Management.",
      msgRecoveryBlocked: "Recovery mode active: automatic writes are blocked to protect stored data.",
      msgRecoveryOk: "Storage recovery succeeded and was verified.",
      msgRecoveryFail: "Recovery failed; RECOVERY_REQUIRED remains active without overwriting original data.",
      hubTitle: "Management Module Quick Access",
      hubSub: "Direct links to authoritative primary tabs with zero duplicated views.",
      matBuildLabel: "1.6.6-pdf-align",
      footBadgeSub: "Intelligent Retail • Local",
      storeNameMock: "Main Store",
      repPageTitle: "Reports & Analytics",
      btnExportCsv: "Export CSV", btnPrintRep: "Print Report", btnRefresh: "Refresh",
      repTabSales: "Sales Analytics", repTabTx: "Transactions", repTabStock: "Stock Report",
      repTabBuy: "Purchasing Report", repTabFin: "Finance Report", repTabCust: "Customer Analytics",
      repCatLbl: "Category", repTotalSales: "Total Sales", repMarginPct: "Profit Margin",
      repTrendDaily: "Daily Sales Trend", repByCatTitle: "Sales by Category",
      repDetailTitle: "Analytics Detail & Insights", repStoreTitle: "Store Performance",
      invDonutTitle: "Inventory Status Mix",
      purKpiSup: "Total Suppliers", purKpiDocs: "Receiving Docs (RCV)", purKpiUnits: "Total Units Received",
      custKpiActive: "Active Buyers", custKpiSpend: "Recorded Spend", custKpiTier: "Tier / Loyalty Points",
      custDonutTitle: "Customer Segmentation (Local Mock)",
      mdSub: "Central reference hub for product catalog, categories, units, price list, and storage areas.",
      mdKpiNoImg: "Items Without Photo",
      mdTabCatalog: "Product Catalog", mdTabCat: "Categories", mdTabUnit: "Units", mdTabPrice: "Price List", mdTabArea: "Storage Areas",
      lblSellPrice: "Selling Price per Unit (Rp) *",
      trHistTitle: "Stock Transfer History",
      finDonutTitle: "Cash Flow Composition (Local Mock)",
      btnExportJson: "Export Data (JSON)",
      btnImportJson: "Import Data (JSON)",
      lblDueShort: "Due",
      noteResDecRules: "DEC-01: single source location • DEC-02: full payment required • DEC-03: late payment goes to reconciliation.",
      noteLoyPending: "LOY-01 (Loyalty Program): Planned / Pending Owner Decision.",
      lblSalesRetShort: "Sales Return",
      lblPurRefShort: "Purchase Ref",
      lblRcvDocs: "RCV Docs",
      lblReadyShort: "Ready",
      noteQrnInvariant: "Quarantine invariant: sellable available is always 0.",
      purFlowTitle: "Purchasing Flow & Supplier Directory (Visual 02 & 17)",
      purFlowSub: "Supplier summary and receiving workflow status (local simulation).",
      poStep1: "1. Draft PO", poStep2: "2. Received (RCV)", poStep3: "3. Verified", poStep4: "4. Return Ref. (DEC-04)",
      finAccCash: "Cash Drawer (Simulated)", finAccBank: "Bank / QRIS / Non-Cash (Simulated)", finAccTax: "Tax / VAT 11% (Placeholder)",
      repAnalyticsTitle: "Sales Analytics by Payment Method (Visual 23)",
      phAuditSearch: "Search activity / target...",
      btnStockCard: "Stock Card",
      p4Title: "Policy-Gated Shells Pending Owner (Phase 4)",
      p4Sub: "Read-only / disabled shells aligned to the 32-visual baseline. No business formula locked.",
      p5Title: "Future Scope Blueprints (Phase 5 — Out of MVP)",
      p5Sub: "Shown as visual architecture references only; inactive in this local build.",
      flowTitle: "End-to-End Operational Flow (Visual 12)",
      flowSub: "Click any stage to jump directly to its authoritative module.",
      flowBadge: "Local Diagram",
      flowMaster: "Master & SKU", flowMasterSub: "Products & areas",
      flowBuy: "Purchasing", flowBuySub: "Receive stock",
      flowInv: "Inventory", flowInvSub: "Balances & moves",
      flowRes: "Reservations", flowResSub: "DEC-01 / 02 / 03",
      flowPos: "POS (Cashier)", flowPosSub: "Popup window",
      flowFin: "Finance", flowFinSub: "Cash & expenses",
      flowRep: "Reports", flowRepSub: "Read-only",
      btnMarkRead: "Mark Read",
      catAllShort: "All", catStock: "Stock", catOrder: "Orders", catSystem: "System",
      phHistSearch: "Search receipt / customer...", optAllMethods: "All Methods",
      mCartItems: "items", mJumpCart: "View Cart",
      cmdGrpMod: "Modules", cmdGrpSku: "Products", cmdGrpCust: "Customers", cmdGrpSale: "Sales",
      btnDetail: "Details",
      dashViewOps: "Operational Summary",
      dashViewExec: "Executive Summary",
      lowStockPlaceholderBadge: "Low-stock threshold: demo default (Placeholder — Pending Owner)",
      execTitle: "Executive Summary (Read-Only)",
      execSub: "Shares local state with Operational Summary with zero duplicated state.",
      execPeriodLbl: "Period",
      execPeriodToday: "Today",
      execPeriod7d: "Last 7 Days",
      execPeriodAll: "All Time",
      execRevLbl: "Net Revenue",
      execTxLbl: "Transactions",
      execAvgLbl: "Average Ticket",
      execRiskLbl: "At-Risk Items (Low Stock)",
      execMarginLbl: "Margin / Gross Profit",
      execMarginNote: "Pending DEC-04 decision",
      execCatTitle: "Product Category Mix",
      execReadOnlyHint: "Read-only",
      execRiskTitle: "Low-Stock Risk",
      posViewStd: "Standard View",
      posViewCompact: "Compact View",
      posSyncBadge: "Local sync active (best-effort)",
      posLeaseWarn: "Another POS popup window is open. Write coordination is best-effort on localStorage (not an atomic DB transaction).",
      sumTaxPlaceholder: "Tax / VAT 11% (Placeholder — Pending Owner)",
      tlCreated: "Hold Order Created",
      tlSingleLoc: "Single source location check (DEC-01)",
      tlPayment: "Full Payment Required (DEC-02)",
      tlLate: "Late Payment Review (DEC-03)",
      tlPendingNote: "Awaiting full payment",
      tlDoneNote: "Fully paid & consumed",
      tlReleasedNote: "Released back to available stock",
      mockLocNote: "Location IDs (POS-A1/GUD-A1/QRN-A1) are UI mock labels only, not final schema.",
      hubInvDesc: "Catalog, balances & transfers",
      hubResDesc: "Sales management (holds)",
      hubRecDesc: "Late payments (manual review)",
      hubPurDesc: "Receiving & purchase returns",
      hubCustDesc: "Customer list (Loyalty: Planned)",
      hubFinDesc: "Cash flow & expenses",
      hubAssetDesc: "Separated from stock inventory",
      hubRepDesc: "Read-only analytics & audit",
      matDec04Short: "DEC-04: Pending Owner",
      matSalesModule: "Sales Management",
      matDec03Short: "DEC-03: Manual Review",
      btnAddPurRet: "+ Record Purchase Return",
      colDocId: "Receiving ID",
      purRetTitle: "Purchase Return References (Separate from Sales Return)",
      purRetSub: "Stores draft/reference records in local simulation only. No automatic impact on stock, Finance, COGS, or Inventory Valuation.",
      colPrId: "Ref. ID",
      colSourceRcv: "Source Receiving",
      colDecisionStatus: "Decision",
      colActor: "Actor",
      colAuditRef: "Audit Ref",
      custLoyaltySub: "Loyalty & membership program is not active in this simulation.",
      matLoyaltyPlanned: "Loyalty & Membership: Planned",
      matTaxPending: "Tax / VAT: Pending Owner",
      matAssetSep: "Separated from Stock Inventory",
      repReadOnlySub: "Report and audit summaries are read-only views from local simulation data.",
      matReadOnly: "Read-Only",
      setBuildLbl: "Build Identity",
      prModalTitle: "Record Purchase Return Reference",
      prImpactNotice: "Local simulation note only: does not change stock, Finance, COGS, or Inventory Valuation. \"RECORDED\" is not business approval or execution.",
      lblSourceRcvReq: "Source Receiving Document *",
      lblPrStatus: "Record Status",
      prStatusDraft: "DRAFT (Initial Draft)",
      prStatusRecorded: "RECORDED (Saved in UI Mock)",
      lblProductReq: "Item *",
      lblPrQtyReq: "Reference Return Qty *",
      lblPrNote: "Note / Reason (Optional)",
      phPrNote: "e.g., Damaged packaging on supplier delivery",
      btnPrSave: "Save Reference",
      msgPrNoReceiving: "No receiving document exists yet. Record incoming goods first.",
      msgPrInvalidRcv: "Source receiving document is invalid.",
      msgPrInvalidSku: "Item not found.",
      msgPrInvalidQty: "Reference return quantity must be a positive number greater than 0.",
      msgPrSkuMismatch: "Returned item must match the item on the source receiving document.",
      msgPrQtyExceeds: "Return quantity exceeds the remaining quantity on the source receiving document.",
      msgPrSaved: "Purchase return reference saved (zero impact on stock/Finance/COGS).",
      posPopupBadge: "Detached POS Window",
      btnBackMgmt: "Back to Management",
      dashTrendTitle: "7-Day Sales Trend",
      dashQaTitle: "Quick Actions",
      qaPos: "POS (Cashier)", qaPosSub: "New window",
      qaAddProd: "Add Product", qaAddSub: "New item",
      qaReceive: "Receive Goods", qaRcvSub: "Supplier in",
      qaRes: "Held Order", qaResSub: "Reserve stock",
      qaMut: "Stock Transfer", qaMutSub: "Between areas",
      qaRep: "Daily Report", qaRepSub: "Read-only",
      dashLowTitle: "Low Stock Alerts",
      resKpiActiveLbl: "Active Orders",
      resKpiRecLbl: "Needs Reconciliation",
      resKpiDoneLbl: "Settled",
      resKpiValLbl: "Active Order Value",
      posCatTitle: "Product Categories",
      catAll: "All Products", catStaples: "Staples & Groceries", catDrinks: "Beverages",
      catCare: "Home & Care", catBundle: "Bundles", catQrn: "Quarantined", catOther: "Others",
      msgPosPopupFallback: "Popup blocked — opening POS in this window.",
      sidePosLaunch: "POS (Cashier)",
      grpSales: "Sales",
      grpPurchasing: "Purchasing",
      grpInventory: "Inventory (Stock)",
      grpCustomers: "Customers (CRM)",
      grpFinance: "Finance & Cash",
      grpReports: "Reports & Analytics",
      grpMaster: "Master Data",
      grpTax: "Tax & Compliance",
      grpSettings: "System Settings",
      subPurReturn: "Purchase Return (Ref.)",
      subTransfer: "Stock Transfer",
      subLoyalty: "Loyalty",
      subMasterProd: "Products & Pricing",
      subTaxMgmt: "Tax Management",
      subTaxRecap: "Summary & Reconcile",
      navHardware: "Devices & Hardware",
      navBranches: "Branch Management"
    }
  };

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.id[key] || key;
  const locName = (id) => {
    if (id === "POS-A1") return t("locPos");
    if (id === "GUD-A1") return t("locGud");
    if (id === "QRN-A1") return t("locQrn");
    if (typeof state !== "undefined" && Array.isArray(state.customLocations)) {
      const f = state.customLocations.find((x) => x.id === id);
      if (f) return f.name;
    }
    return id;
  };
  const isLocSellable = (locId) => {
    if (locId === "QRN-A1") return false;
    if (typeof state !== "undefined" && Array.isArray(state.customLocations)) {
      const f = state.customLocations.find((x) => x.id === locId);
      if (f) return Boolean(f.sellable);
    }
    return true;
  };
  const labelBucket = (b) => b === "QUARANTINE" ? t("lblQuarantine") : (b === "BUNDLE" ? t("lblBundle") : t("lblSellable"));
  const labelMethod = (m) => ({ CASH: t("payCash"), QRIS: "QRIS", CARD: t("payCard"), TRANSFER: t("payTransfer"), EWALLET: t("payEwallet") }[m] || m);
  const labelRes = (st) => ({ ACTIVE: t("statusActiveRes"), CONSUMED: t("statusConsumedRes"), RELEASED: t("statusReleasedRes") }[st] || st);
  const labelRole = (r) => ({ OWNER: t("roleOwnerShort"), ADMIN: t("roleAdminShort"), CASHIER: t("roleCashierShort") }[r] || r);

  const svgForBucket = (isQ, isB) => {
    if (isQ) return `<svg viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="1.8"><path d="M12 3L2 20h20L12 3z"/><path d="M12 9v4M12 17h.01"/></svg>`;
    if (isB) return `<svg viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="1.8"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M7.5 8a2.5 2.5 0 1 1 4.5-1.5A2.5 2.5 0 1 1 16.5 8"/></svg>`;
    return `<svg viewBox="0 0 24 24" fill="none" stroke="#0891B2" stroke-width="1.8"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>`;
  };
  const thumbInner = (p, isQ) => p && p.image ? `<img src="${p.image}" alt="${p.name}" />` : svgForBucket(isQ, p && p.bucket === "BUNDLE");

  const defaultState = () => {
    const products = window.NEXORA_SEED_PRODUCTS.map((p, idx) => {
      const isQ = p.bucket === "QUARANTINE";
      const isB = p.bucket === "BUNDLE";
      return { sku: p.sku, name: p.name, brand: "", unit: p.unit, bucket: p.bucket, price: isB ? 125000 + (idx % 2) * 35000 : (isQ ? 0 : 12000 + ((idx * 3500) % 65000)), cost_price: isQ ? 0 : 9000 + ((idx * 2500) % 45000), image: null };
    });
    const balances = [];
    products.forEach((p, idx) => {
      if (p.bucket === "QUARANTINE") balances.push({ sku: p.sku, location_id: "QRN-A1", physical: 3 + (idx % 4), reserved: 0 });
      else if (p.sku === "SKU-001") {
        balances.push({ sku: p.sku, location_id: "POS-A1", physical: 6, reserved: 0 });
        balances.push({ sku: p.sku, location_id: "GUD-A1", physical: 40, reserved: 10 });
      } else {
        const lowPos = (idx === 2 || idx === 6 || idx === 12 || idx === 20);
        balances.push({ sku: p.sku, location_id: "POS-A1", physical: lowPos ? (idx % 3) : (3 + (idx % 6)), reserved: 0 });
        balances.push({ sku: p.sku, location_id: "GUD-A1", physical: 20 + ((idx * 7) % 41), reserved: 0 });
      }
    });
    const p1 = products[0];
    const now = Date.now();
    return {
      lang: "id",
      workspace: "MGMT",
      activeTab: "dashboard",
      activeRole: "OWNER",
      products, balances,
      cart: [],
      reservations: [{ order_id: "PSN-0001", customer: "Toko Berkah Jaya", phone: "081298765432", batch_note: "PO-BCH-001", due_at: "", sku: "SKU-001", location_id: "GUD-A1", qty: 10, total: p1.price * 10, status: "ACTIVE" }],
      sales: [],
      reconciliations: [],
      receivings: [{ id: "RCV-0001", ts: new Date(now - 90 * 60000).toISOString(), sku: "SKU-001", locId: "GUD-A1", supplier: "Distributor Pangan Utama", docNo: "SJ-001", qty: 40, cost: p1.cost_price }],
      returns: [],
      purchaseReturns: [],
      customers: [{ id: "CUST-1", name: "Toko Berkah Jaya", phone: "081298765432", note: "Pelanggan langganan" }],
      expenses: [{ ts: new Date(now - 120 * 60000).toISOString(), title: "Kantong Belanja & Struk", amount: 75000 }],
      assets: [
        { name: "Komputer Kasir & Pemindai Barcode", cond: "GOOD", value: 6500000 },
        { name: "Timbangan Digital Meja", cond: "GOOD", value: 850000 },
        { name: "Rak Pajangan Besi (4 Unit)", cond: "GOOD", value: 4200000 }
      ],
      shifts: [],
      shiftOpening: 500000,
      audit: [
        { ts: new Date(now - 10 * 60000).toISOString(), action: "Pemisahan Barang Rusak", target: "SKU-048 & SKU-050", result: "Berhasil", note: "Dipisahkan ke Area Barang Rusak (0 tersedia dijual)." },
        { ts: new Date(now - 25 * 60000).toISOString(), action: "Pesanan Ditahan", target: "PSN-0001", result: "Berhasil", note: "Toko Berkah Jaya (081298765432) • 10 Sak Beras Medium 5 kg." },
        { ts: new Date(now - 45 * 60000).toISOString(), action: "Pindah Stok", target: "SKU-002", result: "Berhasil", note: "10 Pack dari Gudang Utama ke Rak Kasir." },
        { ts: new Date(now - 90 * 60000).toISOString(), action: "Stok Masuk", target: "SKU-001", result: "Berhasil", note: "40 Sak ke Gudang Utama dari Distributor Pangan Utama." }
      ]
    };
  };

  const ROLE_ALLOWED_TABS = {
    OWNER: ["dashboard","inventory","reservations","reconcile","purchasing","customers","finance","assets","reports","master-data","settings","pos-checkout","pos-shift","pos-history"],
    ADMIN: ["dashboard","inventory","reservations","reconcile","purchasing","customers","reports","master-data","pos-checkout","pos-shift","pos-history"],
    CASHIER: ["dashboard","inventory","reservations","pos-checkout","pos-shift","pos-history"]
  };

  // FINDING 02: Deterministic anti-collision receiving ID generator
  function nextReceivingId(list) {
    const used = new Set();
    let maxNum = 0;
    (Array.isArray(list) ? list : []).forEach((rv) => {
      if (rv && typeof rv.id === "string" && rv.id.trim()) {
        const id = rv.id.trim();
        used.add(id);
        const m = /^RCV-(\d+)$/i.exec(id);
        if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
      }
    });
    let seq = maxNum + 1;
    while (used.has(`RCV-${String(seq).padStart(4, "0")}`)) seq++;
    return `RCV-${String(seq).padStart(4, "0")}`;
  }

  function migrateState(s, allowDuringRecovery = false) {
    // FINDING 01: Refuse migration during RECOVERY_REQUIRED unless called by explicit validated recovery
    if (storageStatus === "RECOVERY_REQUIRED" && !allowDuringRecovery) {
      throw new Error("migrateState blocked: RECOVERY_REQUIRED");
    }
    const base = defaultState();
    const out = (s && typeof s === "object") ? s : base;
    if (!Array.isArray(out.products) || !out.products.length) out.products = base.products;
    if (!Array.isArray(out.balances) || !out.balances.length) {
      // Non-destructive migration: derive balances from existing products without wiping sales/orders
      out.balances = [];
      out.products.forEach((p, idx) => {
        if (p.bucket === "QUARANTINE") {
          out.balances.push({ sku: p.sku, location_id: "QRN-A1", physical: Number(p.physical) || 3 + (idx % 4), reserved: 0 });
        } else {
          out.balances.push({ sku: p.sku, location_id: "POS-A1", physical: 5, reserved: 0 });
          out.balances.push({ sku: p.sku, location_id: "GUD-A1", physical: Number(p.physical) || 20, reserved: Number(p.reserved) || 0 });
        }
      });
    }
    ["cart","reservations","sales","reconciliations","receivings","returns","purchaseReturns","customers","expenses","assets","shifts","audit"].forEach((k) => {
      if (!Array.isArray(out[k])) out[k] = (k === "audit" || k === "customers" || k === "assets") ? base[k] : [];
    });
    // FINDING 02: Deterministic, collision-free migration for receivings[].id
    const usedRcvIds = new Set();
    let maxRcvNum = 0;
    out.receivings.forEach((rv) => {
      if (rv && typeof rv.id === "string" && rv.id.trim()) {
        const id = rv.id.trim();
        usedRcvIds.add(id);
        const m = /^RCV-(\d+)$/i.exec(id);
        if (m) maxRcvNum = Math.max(maxRcvNum, parseInt(m[1], 10));
      }
    });
    const seenRcvIds = new Set();
    out.receivings.forEach((rv) => {
      if (!rv || typeof rv !== "object") return;
      const rawId = typeof rv.id === "string" ? rv.id.trim() : "";
      if (rawId && !seenRcvIds.has(rawId)) {
        rv.id = rawId;
        seenRcvIds.add(rawId);
        return;
      }
      let seq = maxRcvNum + 1;
      while (usedRcvIds.has(`RCV-${String(seq).padStart(4, "0")}`) || seenRcvIds.has(`RCV-${String(seq).padStart(4, "0")}`)) seq++;
      maxRcvNum = seq;
      const newId = `RCV-${String(seq).padStart(4, "0")}`;
      rv.id = newId;
      usedRcvIds.add(newId);
      seenRcvIds.add(newId);
    });
    out.lang = out.lang === "en" ? "en" : "id";
    out.activeRole = ROLE_ALLOWED_TABS[out.activeRole] ? out.activeRole : "OWNER";
    out.workspace = out.workspace === "POS" ? "POS" : "MGMT";
    out.activeTab = out.activeTab || (out.workspace === "POS" ? "pos-checkout" : "dashboard");
    if (!Array.isArray(out.customCategories)) out.customCategories = [];
    if (!Array.isArray(out.customUnits)) out.customUnits = [];
    if (!Array.isArray(out.customLocations)) out.customLocations = [];
    if (typeof out.shiftOpening !== "number" || Number.isNaN(out.shiftOpening)) out.shiftOpening = 500000;
    return out;
  }

  // R-CP1-01: Storage status & write protection state (session memory only)
  let storageStatus = "NORMAL"; // "NORMAL" | "RECOVERY_REQUIRED"
  let corruptRawSnapshot = null;

  // FINDING 01: Early-return guard blocking ALL state/memory mutations during RECOVERY_REQUIRED
  const guardRecovery = (actionLabel) => {
    if (storageStatus === "RECOVERY_REQUIRED") {
      toast(t("msgRecoveryBlocked"));
      console.warn(`NEXORA mutation blocked (RECOVERY_REQUIRED): ${actionLabel || "unknown"}`);
      return false;
    }
    return true;
  };

  function validateStatePayload(obj) {
    return Boolean(obj && typeof obj === "object" && Array.isArray(obj.products) && obj.products.length > 0 && Array.isArray(obj.balances));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = defaultState();
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh)); } catch (_) {}
        storageStatus = "NORMAL";
        corruptRawSnapshot = null;
        return fresh;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Invalid root JSON payload");
      }
      storageStatus = "NORMAL";
      corruptRawSnapshot = null;
      return migrateState(parsed);
    } catch (err) {
      // R-CP1-01: Preserve corrupt raw data in localStorage untouched; hold snapshot in memory only
      storageStatus = "RECOVERY_REQUIRED";
      try { corruptRawSnapshot = localStorage.getItem(STORAGE_KEY); } catch (_) { corruptRawSnapshot = null; }
      console.warn("NEXORA loadState RECOVERY_REQUIRED:", err);
      return defaultState();
    }
  }

  // P1.1: Security & UI Shared Helpers (XSS escaping, RT-CMP-13 Summary Box, Timeline, Focus Trap)
  const DEFAULT_LOW_STOCK_THRESHOLD = 3; // Placeholder — Pending Owner (configurable)
  const escapeHtml = (val) => String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  const localDateKey = (d) => {
    const dt = d instanceof Date ? d : new Date(d);
    if (Number.isNaN(dt.getTime())) return "";
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  };

  // RT-CMP-13: 7-attribute Summary Box contract
  function renderSummaryBox(rows) {
    const list = Array.isArray(rows) ? rows : [];
    const html = list.map((r) => {
      const label = escapeHtml(r.label || "");
      const value = r.rawHtml ? String(r.value ?? "") : escapeHtml(r.value ?? "—");
      const variant = r.variant ? ` ${escapeHtml(r.variant)}` : "";
      const mutedCls = r.muted ? " placeholder" : "";
      const idAttr = r.id ? ` id="${escapeHtml(r.id)}"` : "";
      const noteHtml = r.note ? `<div class="hint" style="margin:2px 0 0;font-size:10.5px;">${escapeHtml(r.note)}</div>` : "";
      return `<div class="summary-row${variant}${mutedCls}"${idAttr}><span>${label}${noteHtml}</span><span>${value}</span></div>`;
    }).join("");
    return `<div class="summary-box">${html}</div>`;
  }

  function renderTimeline(steps) {
    const list = Array.isArray(steps) ? steps : [];
    return `<div class="timeline">${list.map((s) => `
      <div class="timeline-item">
        <span class="timeline-dot ${escapeHtml(s.state || "")}"></span>
        <div class="timeline-body"><strong>${escapeHtml(s.title || "")}</strong><span>${escapeHtml(s.desc || "")}</span></div>
      </div>`).join("")}</div>`;
  }

  // P1.3: Client-side best-effort cross-window write coordination (NOT atomic DB transaction)
  const POS_LEASE_KEY = "NEXORA_UI_MOCK_POS_LEASE";
  const TAB_ID = (() => {
    try {
      let id = sessionStorage.getItem("NEXORA_TAB_ID");
      if (!id) { id = `tab-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`; sessionStorage.setItem("NEXORA_TAB_ID", id); }
      return id;
    } catch (_) { return `tab-${Date.now()}`; }
  })();
  let sessionDashView = "ops";       // Visual 20 ("ops") | Visual 16 ("exec") — session only
  let sessionPosView = "standard";   // Visual 04 ("standard") | Visual 18 ("compact") — session only
  let sessionExecPeriod = "7d";      // "today" | "7d" | "all" — session only
  let lowStockThreshold = DEFAULT_LOW_STOCK_THRESHOLD; // Placeholder — Pending Owner

  const writeStateImmediate = () => {
    try {
      const nextRev = (Number(state._rev) || 0) + 1;
      state._rev = nextRev;
      state._updatedAt = new Date().toISOString();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      console.warn("NEXORA saveState error:", err);
      toast(state.lang === "en" ? "Local storage is full; changes kept temporarily." : "Penyimpanan lokal penuh; perubahan disimpan sementara.");
      return false;
    }
  };

  const saveState = () => {
    // R-CP1-01: Refuse ALL automatic writes while in RECOVERY_REQUIRED
    if (storageStatus === "RECOVERY_REQUIRED") {
      console.warn("NEXORA saveState blocked: RECOVERY_REQUIRED");
      return false;
    }
    const ok = writeStateImmediate();
    if (ok && IS_POS_POPUP) checkPosSoftLease();
    if (typeof navigator !== "undefined" && navigator.locks && typeof navigator.locks.request === "function") {
      // Best-effort lock ping to serialize overlapping async cross-window writes
      navigator.locks.request("nexora_ui_mock_write", { ifAvailable: true }, async () => {
        if (storageStatus === "RECOVERY_REQUIRED") return;
      }).catch(() => {});
    }
    return ok;
  };

  function checkPosSoftLease() {
    if (!IS_POS_POPUP || storageStatus === "RECOVERY_REQUIRED") return false;
    try {
      const raw = localStorage.getItem(POS_LEASE_KEY);
      const now = Date.now();
      const parsed = raw ? JSON.parse(raw) : null;
      const otherActive = parsed && parsed.tabId && parsed.tabId !== TAB_ID && (now - Number(parsed.ts || 0)) < 15000;
      const banner = document.getElementById("posLeaseBanner");
      if (banner) banner.hidden = !otherActive;
      if (!otherActive) {
        localStorage.setItem(POS_LEASE_KEY, JSON.stringify({ tabId: TAB_ID, ts: now }));
      }
      return Boolean(otherActive);
    } catch (_) {
      return false;
    }
  }

  function refreshFromStorageIfExternal() {
    if (storageStatus === "RECOVERY_REQUIRED") return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && Number(parsed._rev || 0) > Number(state._rev || 0)) {
        const prevWs = state.workspace, prevTab = state.activeTab;
        state = loadState();
        if (IS_POS_POPUP) {
          state.workspace = "POS";
          state.activeTab = String(prevTab || "").startsWith("pos-") ? prevTab : "pos-checkout";
        } else if (storageStatus === "NORMAL") {
          state.workspace = prevWs;
          state.activeTab = prevTab;
        }
        applyRolePermissions();
        renderAll();
      }
    } catch (_) {}
  }

  function attemptStorageRecovery(payloadObj, reasonLabel) {
    const candidate = migrateState(payloadObj, true);
    if (!validateStatePayload(candidate)) {
      return false;
    }
    const serialized = JSON.stringify(candidate);
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
      const readBack = localStorage.getItem(STORAGE_KEY);
      const verified = readBack ? JSON.parse(readBack) : null;
      if (!validateStatePayload(verified)) {
        throw new Error("Read-back verification failed");
      }
      state = migrateState(verified, true);
      storageStatus = "NORMAL";
      corruptRawSnapshot = null;
      state.audit.unshift({
        ts: new Date().toISOString(),
        action: "Pemulihan Penyimpanan",
        target: STORAGE_KEY,
        result: "Berhasil",
        note: reasonLabel || "Payload tervalidasi, disimpan, dan diverifikasi."
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      console.warn("NEXORA recovery failed:", err);
      storageStatus = "RECOVERY_REQUIRED";
      return false;
    }
  }

  let state = loadState();
  const IS_POS_POPUP = (() => {
    try { return new URLSearchParams(window.location.search).get("mode") === "pos"; } catch (_) { return false; }
  })();
  let posCatFilter = "ALL";
  const BUILTIN_UNITS = ["Pcs","Pack","Dus","Kg","Gram","Liter","Botol","Pouch","Sak","Kaleng","Box","Renteng","Lusin"];
  const getAllCategories = () => {
    const base = [
      { code: "STAPLES", label: t("catStaples"), builtin: true },
      { code: "DRINKS", label: t("catDrinks"), builtin: true },
      { code: "CARE", label: t("catCare"), builtin: true },
      { code: "BUNDLE", label: t("catBundle"), builtin: true },
      { code: "OTHER", label: t("catOther"), builtin: true }
    ];
    const custom = Array.isArray(state.customCategories) ? state.customCategories.map((c) => ({ code: c.code, label: c.label, builtin: false })) : [];
    return [...base, ...custom];
  };
  const getAllUnits = () => {
    const set = new Set([...BUILTIN_UNITS, ...(Array.isArray(state.customUnits) ? state.customUnits : []), ...state.products.map((p) => p.unit).filter(Boolean)]);
    return Array.from(set);
  };
  const prodCategoryLabel = (code) => {
    if (code === "QRN") return t("catQrn");
    const found = getAllCategories().find((c) => c.code === code);
    return found ? found.label : code;
  };
  function syncCategoryAndUnitSelects() {
    const cats = getAllCategories();
    const units = getAllUnits();
    const fillCat = (id, includeAll, includeQrn) => {
      const el = document.getElementById(id);
      if (!el) return;
      const prev = el.value;
      const opts = [];
      if (includeAll) opts.push(`<option value="ALL">${escapeHtml(t("catAll"))}</option>`);
      cats.forEach((c) => opts.push(`<option value="${escapeHtml(c.code)}">${escapeHtml(c.label)}</option>`));
      if (includeQrn) opts.push(`<option value="QRN">${escapeHtml(t("catQrn"))}</option>`);
      el.innerHTML = opts.join("");
      if (prev && Array.from(el.options).some((o) => o.value === prev)) el.value = prev;
    };
    fillCat("pmCategory", false, false);
    fillCat("mdCatFilter", true, true);
    fillCat("repCatFilter", true, false);
    const pmU = document.getElementById("pmUnit");
    if (pmU) {
      const prev = pmU.value;
      pmU.innerHTML = units.map((u) => `<option value="${escapeHtml(u)}">${escapeHtml(u)}</option>`).join("");
      if (prev && Array.from(pmU.options).some((o) => o.value === prev)) pmU.value = prev;
    }
    const allLocIds = [
      "POS-A1",
      "GUD-A1",
      "QRN-A1",
      ...(Array.isArray(state.customLocations) ? state.customLocations.map((x) => x.id) : [])
    ];
    const fillLoc = (id, includeAll, includeNonSellable) => {
      const el = document.getElementById(id);
      if (!el) return;
      const prev = el.value;
      const opts = [];
      if (includeAll) opts.push(`<option value="ALL">${escapeHtml(t("optAllAreas"))}</option>`);
      allLocIds.forEach((lid) => {
        if (!includeNonSellable && !isLocSellable(lid)) return;
        opts.push(`<option value="${escapeHtml(lid)}">${escapeHtml(locName(lid))}</option>`);
      });
      el.innerHTML = opts.join("");
      if (prev && Array.from(el.options).some((o) => o.value === prev)) el.value = prev;
    };
    fillLoc("invLoc", true, true);
    fillLoc("trFrom", false, true);
    fillLoc("trTo", false, true);
    fillLoc("rcvLoc", false, false);
    fillLoc("resLoc", false, true);
  }

  const prodCategory = (p) => {
    if (!p) return "OTHER";
    if (p.bucket === "QUARANTINE") return "QRN";
    if (p.category && String(p.category).trim()) return String(p.category).trim();
    if (p.bucket === "BUNDLE") return "BUNDLE";
    const n = (p.name || "").toLowerCase();
    if (/beras|minyak|gula|tepung|garam|telur|mie|kecap|saus|bawang|cabe|kentang|daging|ayam|kapulaga|kayu manis/.test(n)) return "STAPLES";
    if (/kopi|teh|susu|air|minuman|sirup/.test(n)) return "DRINKS";
    if (/sabun|sampo|pasta|sikat|deterjen|pelembut|tisu|popok|pembalut|nyamuk|plastik/.test(n)) return "CARE";
    return "OTHER";
  };
  if (IS_POS_POPUP) {
    document.body.classList.add("pos-popup-mode");
    state.workspace = "POS";
    if (!String(state.activeTab || "").startsWith("pos-")) state.activeTab = "pos-checkout";
  }

  // R-CP1-06: Cart active / dirty state hooks (no business logic mutation)
  const hasActiveCart = () => Array.isArray(state.cart) && state.cart.length > 0;
  const isCartDirty = () => {
    const discVal = Number(document.getElementById("posDiscVal")?.value || 0);
    const cashVal = Number(document.getElementById("posCashIn")?.value || 0);
    return hasActiveCart() || discVal > 0 || cashVal > 0;
  };

  function applyRolePermissions() {
    const allowed = ROLE_ALLOWED_TABS[state.activeRole] || ROLE_ALLOWED_TABS.OWNER;
    // Filter sidebar menu buttons based on active role (preserve future/disabled buttons cleanly)
    document.querySelectorAll(".nav-btn[data-tab]").forEach((btn) => {
      const tab = btn.dataset.tab;
      btn.style.display = allowed.includes(tab) ? "flex" : "none";
    });
    // Hide accordion group header only if all its role-gated .nav-btn[data-tab] children are hidden
    document.querySelectorAll(".nav-group").forEach((grp) => {
      const tabBtns = grp.querySelectorAll(".nav-btn[data-tab]");
      if (!tabBtns.length) return;
      const anyVisible = Array.from(tabBtns).some((b) => allowed.includes(b.dataset.tab));
      grp.style.display = anyVisible ? "grid" : "none";
    });
    // Redirect safely if currently on a forbidden tab (without resetting data!)
    if (!allowed.includes(state.activeTab)) {
      state.activeTab = state.activeRole === "CASHIER" ? "pos-checkout" : "dashboard";
      state.workspace = state.activeTab.startsWith("pos-") ? "POS" : "MGMT";
      saveState();
    }
    const owner = isOwner();
    const adminOrOwner = isAdminOrOwner();
    const setDis = (id, dis) => { const el = document.getElementById(id); if (el) el.disabled = dis; };
    setDis("btnReset", !owner);
    setDis("btnReset2", !owner);
    setDis("btnCloseShift", !owner);
    setDis("btnAddProduct", !adminOrOwner);
    setDis("btnReceiveGoods", !adminOrOwner);
    setDis("btnPurReceive", !adminOrOwner);
    setDis("btnOpenPurchaseReturn", !adminOrOwner);
    setDis("btnTransfer", !adminOrOwner);
    const roleEl = document.getElementById("roleSelect");
    if (roleEl) roleEl.value = state.activeRole;
  }

  const safeRun = (label, fn) => {
    try { fn(); } catch (err) { console.warn(`NEXORA render section [${label}] error:`, err); }
  };
  const logAudit = (action, target, result, note) => {
    if (storageStatus === "RECOVERY_REQUIRED") return false;
    state.audit.unshift({ ts: new Date().toISOString(), action, target, result, note });
    return saveState();
  };
  const toast = (msg) => {
    const el = document.getElementById("toast");
    el.textContent = msg; el.style.display = "block";
    clearTimeout(toast._t); toast._t = setTimeout(() => { el.style.display = "none"; }, 3400);
  };
  const fmt = (n) => Number(n || 0).toLocaleString(state.lang === "en" ? "en-US" : "id-ID");
  const getProd = (sku) => state.products.find((p) => p.sku === sku);
  const getBal = (sku, locId) => state.balances.find((b) => b.sku === sku && b.location_id === locId);
  const ensureBal = (sku, locId) => {
    let b = getBal(sku, locId);
    if (!b) { b = { sku, location_id: locId, physical: 0, reserved: 0 }; state.balances.push(b); }
    return b;
  };
  const availBal = (b) => {
    const p = getProd(b.sku);
    return (!p || p.bucket === "QUARANTINE" || !isLocSellable(b.location_id)) ? 0 : Math.max(0, b.physical - b.reserved);
  };
  const isOwner = () => state.activeRole === "OWNER";
  const isAdminOrOwner = () => state.activeRole === "OWNER" || state.activeRole === "ADMIN";
  const requireOwner = (lbl) => { if (isOwner()) return true; toast(t("msgOwnerOnly")); logAudit("Akses Dibatasi", lbl, "Ditolak", t("msgOwnerOnly")); renderAll(); return false; };
  const requireAdmin = (lbl) => { if (isAdminOrOwner()) return true; toast(t("msgAdminOrOwner")); logAudit("Akses Dibatasi", lbl, "Ditolak", t("msgAdminOrOwner")); renderAll(); return false; };

  const cartSubtotal = () => state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartDiscount = () => {
    const sub = cartSubtotal();
    const type = document.getElementById("posDiscType")?.value || "NONE";
    const val = Math.max(0, Number(document.getElementById("posDiscVal")?.value || 0));
    if (type === "NOMINAL") return Math.min(sub, val);
    if (type === "PERCENT") return Math.min(sub, Math.round((sub * Math.min(100, val)) / 100));
    return 0;
  };
  const cartTotal = () => Math.max(0, cartSubtotal() - cartDiscount());
  const cartCount = () => state.cart.reduce((s, i) => s + i.qty, 0);
  const saleNet = (s) => Math.max(0, (s.total || 0) - (s.returned_total || 0));
  const saleStatus = (s) => {
    const r = s.returned_total || 0;
    if (r <= 0) return { label: t("statusPaid"), cls: "posted" };
    if (r >= s.total) return { label: t("statusFullRet"), cls: "quarantine" };
    return { label: t("statusPartialRet"), cls: "reserved" };
  };

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAriaLabel)); });
    document.getElementById("langId").classList.toggle("active", state.lang === "id");
    document.getElementById("langEn").classList.toggle("active", state.lang === "en");
    document.getElementById("langId").setAttribute("aria-pressed", state.lang === "id" ? "true" : "false");
    document.getElementById("langEn").setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
    document.getElementById("wsSideLabel").textContent = state.workspace === "POS" ? t("wsPosTitle") : t("wsMgmtTitle");
  }

  function setWorkspace(ws, tab) {
    const allowed = ROLE_ALLOWED_TABS[state.activeRole] || ROLE_ALLOWED_TABS.OWNER;
    let nextTab = tab || (ws === "POS" ? "pos-checkout" : "dashboard");
    if (!allowed.includes(nextTab)) nextTab = ws === "POS" ? "pos-checkout" : "dashboard";
    const nextWs = nextTab.startsWith("pos-") ? "POS" : "MGMT";
    if (state.workspace === "POS" && nextWs === "MGMT" && hasActiveCart()) {
      toast(t("msgCartActiveSwitch"));
    }
    state.workspace = nextWs;
    state.activeTab = nextTab;
    saveState();
    applyRolePermissions();
    renderAll();
  }

  function goTab(tabId) {
    const allowed = ROLE_ALLOWED_TABS[state.activeRole] || ROLE_ALLOWED_TABS.OWNER;
    if (!allowed.includes(tabId)) {
      toast(t("msgAdminOrOwner"));
      logAudit("Akses Dibatasi", tabId, "Ditolak", t("msgAdminOrOwner"));
      return;
    }
    const nextWs = (tabId === "pos-history" && state.workspace === "MGMT" && !IS_POS_POPUP)
      ? "MGMT"
      : (tabId.startsWith("pos-") ? "POS" : "MGMT");
    if (state.workspace === "POS" && nextWs === "MGMT" && hasActiveCart()) {
      toast(t("msgCartActiveSwitch"));
    }
    state.activeTab = tabId;
    state.workspace = nextWs;
    saveState();
    closeSidebarDrawer();
    applyRolePermissions();
    renderAll();
  }

  function renderAll() {
    safeRun("i18n", applyI18n);
    safeRun("roles", applyRolePermissions);
    const isPos = state.workspace === "POS";
    document.getElementById("wsBtnMgmt").classList.toggle("active", !isPos);
    document.getElementById("wsBtnPos").classList.toggle("active", isPos);
    document.getElementById("wsBtnMgmt").setAttribute("aria-pressed", !isPos ? "true" : "false");
    document.getElementById("wsBtnPos").setAttribute("aria-pressed", isPos ? "true" : "false");
    const profRoleEl = document.getElementById("topProfileRole");
    if (profRoleEl) profRoleEl.textContent = labelRole(state.activeRole);
    document.getElementById("navMgmt").hidden = isPos;
    document.getElementById("navPos").hidden = !isPos;
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", Boolean(b.dataset.tab) && b.dataset.tab === state.activeTab));
    document.querySelectorAll('#navMgmt [data-go="pos-history"]').forEach((b) => {
      b.classList.toggle("active", !isPos && state.activeTab === "pos-history");
      if (!isPos && state.activeTab === "pos-history") {
        const grp = b.closest(".nav-group");
        if (grp) {
          grp.classList.add("open");
          grp.querySelector(".nav-group-toggle")?.setAttribute("aria-expanded", "true");
          const sub = grp.querySelector(".nav-sub");
          if (sub) sub.hidden = false;
        }
      }
    });
    // Auto-expand the accordion group containing the currently active tab
    document.querySelectorAll(".nav-group").forEach((grp) => {
      const activeInside = grp.querySelector(`.nav-btn[data-tab="${state.activeTab}"]`);
      if (activeInside) {
        grp.classList.add("open");
        const sub = grp.querySelector(".nav-sub");
        const tog = grp.querySelector(".nav-group-toggle");
        if (sub) sub.hidden = false;
        if (tog) tog.setAttribute("aria-expanded", "true");
      }
    });
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${state.activeTab}`));
    document.getElementById("shRoleNote").textContent = isOwner() ? "" : t("msgOwnerOnly");
    const recBanner = document.getElementById("recoveryBanner");
    if (recBanner) recBanner.classList.toggle("open", storageStatus === "RECOVERY_REQUIRED");
    const statVal = document.getElementById("setStorageStatVal");
    if (statVal) {
      statVal.textContent = storageStatus;
      statVal.style.color = storageStatus === "RECOVERY_REQUIRED" ? "var(--red)" : "var(--green)";
      statVal.style.fontWeight = "700";
    }
    document.querySelectorAll(".m-nav-btn[data-mobile-go]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mobileGo === state.activeTab);
    });

    // P1.2: Pure read-only Dashboard ViewModel (zero mutation, local date keys for WIB consistency)
    function computeDashboardViewModel(src, periodKey) {
      const products = Array.isArray(src?.products) ? src.products : [];
      const balances = Array.isArray(src?.balances) ? src.balances : [];
      const sales = Array.isArray(src?.sales) ? src.sales : [];
      const reservations = Array.isArray(src?.reservations) ? src.reservations : [];
      const thr = Number.isFinite(lowStockThreshold) ? lowStockThreshold : DEFAULT_LOW_STOCK_THRESHOLD;
      const nowD = new Date();
      const todayKey = localDateKey(nowD);
      const dayKeys = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(nowD.getFullYear(), nowD.getMonth(), nowD.getDate() - i);
        dayKeys.push({
          key: localDateKey(d),
          lbl: d.toLocaleDateString(src?.lang === "en" ? "en-US" : "id-ID", { weekday: "short" })
        });
      }
      const keySet7 = new Set(dayKeys.map((d) => d.key));
      const inPeriod = (s) => {
        const dk = localDateKey(s?.ts);
        if (periodKey === "today") return dk === todayKey;
        if (periodKey === "7d") return keySet7.has(dk);
        return true;
      };
      const periodSales = sales.filter(inPeriod);
      const trend7d = dayKeys.map((d) => ({
        key: d.key,
        lbl: d.lbl,
        total: sales.filter((s) => localDateKey(s?.ts) === d.key).reduce((acc, s) => acc + saleNet(s), 0)
      }));
      const sum7 = trend7d.reduce((a, d) => a + d.total, 0);
      const totalSellable = balances.reduce((s, b) => s + availBal(b), 0);
      const reservedTotal = balances.reduce((s, b) => s + (Number(b.reserved) || 0), 0);
      const totalQuarantinePhysical = balances.filter((b) => b.location_id === "QRN-A1").reduce((s, b) => s + (Number(b.physical) || 0), 0);
      const totalQuarantineAvail = 0; // Invariant: QRN-A1 / QUARANTINE always 0 sellable available
      const periodRevenue = periodSales.reduce((s, x) => s + saleNet(x), 0);
      const avgTicket = periodSales.length ? Math.round(periodRevenue / periodSales.length) : 0;
      const catCounts = { STAPLES: 0, DRINKS: 0, CARE: 0, BUNDLE: 0, OTHER: 0, QRN: 0 };
      products.forEach((p) => { const c = prodCategory(p); catCounts[c] = (catCounts[c] || 0) + 1; });
      const soldMap = {};
      periodSales.forEach((s) => (s.items || []).forEach((i) => {
        const nq = (Number(i.qty) || 0) - (Number(i.returned_qty) || 0);
        if (nq <= 0) return;
        if (!soldMap[i.sku]) soldMap[i.sku] = { sku: i.sku, name: i.name, qty: 0, val: 0 };
        soldMap[i.sku].qty += nq;
        soldMap[i.sku].val += nq * (Number(i.price) || 0);
      }));
      const topProducts = Object.values(soldMap).sort((a, b) => b.qty - a.qty).slice(0, 5);
      const lowStockItems = products.filter((p) => p.bucket !== "QUARANTINE")
        .map((p) => ({
          sku: p.sku,
          name: p.name,
          unit: p.unit,
          pos: availBal(balances.find((b) => b.sku === p.sku && b.location_id === "POS-A1") || { physical: 0, reserved: 0 }),
          gud: availBal(balances.find((b) => b.sku === p.sku && b.location_id === "GUD-A1") || { physical: 0, reserved: 0 })
        }))
        .filter((x) => x.pos <= thr)
        .sort((a, b) => a.pos - b.pos);
      return {
        totalSku: products.length,
        totalSellable,
        reservedTotal,
        totalQuarantinePhysical,
        totalQuarantineAvail,
        activeReservations: reservations.filter((r) => r.status === "ACTIVE").length,
        netSalesToday: sales.reduce((s, x) => s + saleNet(x), 0),
        periodRevenue,
        periodTxCount: periodSales.length,
        avgTicket,
        trend7d,
        sum7,
        catCounts,
        topProducts,
        lowStockItems,
        lowStockThreshold: thr,
        margin: null, // DEC-04 PENDING OWNER
        cogs: null,   // DEC-04 PENDING OWNER
        tax: null     // TAX-01 Placeholder PENDING OWNER
      };
    }

    const dashVm = computeDashboardViewModel(state, sessionExecPeriod);
    const totalSellable = dashVm.totalSellable;
    const totalReserved = dashVm.reservedTotal;
    const totalQuarantine = dashVm.totalQuarantinePhysical;
    const netSales = dashVm.netSalesToday;

    document.getElementById("kpiTotalSku").textContent = dashVm.totalSku;
    document.getElementById("kpiSellable").textContent = fmt(totalSellable);
    document.getElementById("kpiReserved").textContent = fmt(totalReserved);
    document.getElementById("kpiQuarantine").textContent = fmt(totalQuarantine);
    document.getElementById("kpiSalesToday").textContent = "Rp " + fmt(netSales);
    document.getElementById("navSkuCount").textContent = state.balances.length;
    document.getElementById("navResCount").textContent = dashVm.activeReservations;
    document.getElementById("navRecCount").textContent = state.reconciliations.filter((r) => r.flag === "PERLU_DIPERIKSA").length;
    document.getElementById("navAuditCount").textContent = state.audit.length;
    document.getElementById("navCartCount").textContent = cartCount();

    // Sync in-tab presentation view switches (session only — no localStorage write)
    const opsEl = document.getElementById("dashOpsView");
    const execEl = document.getElementById("dashExecView");
    if (opsEl && execEl) {
      opsEl.hidden = sessionDashView !== "ops";
      execEl.hidden = sessionDashView !== "exec";
    }
    document.querySelectorAll("[data-dash-view]").forEach((btn) => {
      const act = btn.dataset.dashView === sessionDashView;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-pressed", act ? "true" : "false");
    });
    const posTabEl = document.getElementById("tab-pos-checkout");
    if (posTabEl) posTabEl.classList.toggle("pos-compact", sessionPosView === "compact");
    document.querySelectorAll("[data-pos-view]").forEach((btn) => {
      const act = btn.dataset.posView === sessionPosView;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-pressed", act ? "true" : "false");
    });

    // Dashboard (Ops - Visual 20)
    document.getElementById("dashAuditBody").innerHTML = state.audit.slice(0, 6).map((a) => `<tr><td>${escapeHtml(a.ts.replace("T"," ").slice(11,19))}</td><td>${escapeHtml(a.action)} — ${escapeHtml(a.target)}</td><td><span class="badge ${a.result === "Berhasil" ? "posted" : "quarantine"}">${a.result === "Berhasil" ? t("resSuccess") : t("resDenied")}</span></td></tr>`).join("");
    document.getElementById("dashSalesBody").innerHTML = state.sales.slice(0, 6).map((s) => {
      const st = saleStatus(s);
      return `<tr><td>${escapeHtml(s.sale_no)}</td><td>${labelMethod(s.method)}</td><td><span class="badge ${st.cls}">${st.label}</span></td><td class="num">Rp ${fmt(saleNet(s))}</td></tr>`;
    }).join("") || `<tr><td colspan="4" style="color:var(--muted)">—</td></tr>`;

    // Reusable 7-day SVG Trend Chart renderer (local date keys)
    const buildTrendSvg = (trend) => {
      const maxVal = Math.max(100000, ...trend.map((d) => d.total));
      const W = 420, H = 148, padL = 14, padR = 14, padT = 18, padB = 26, bw = 30;
      const step = (W - padL - padR) / 7;
      const pts = trend.map((d, idx) => {
        const cx = padL + step * idx + step / 2;
        const barH = Math.max(3, Math.round(((d.total || 0) / maxVal) * (H - padT - padB)));
        return { ...d, cx, cy: H - padB - barH, barH };
      });
      const poly = pts.map((p) => `${p.cx},${p.cy}`).join(" ");
      return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="7-day sales trend">
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#CBD5E1" stroke-width="1"/>
        ${pts.map((p) => `<rect x="${p.cx - bw / 2}" y="${p.cy}" width="${bw}" height="${p.barH}" rx="6" fill="#DCEEFF" stroke="#2563EB" stroke-opacity="0.25"/>`).join("")}
        <polyline fill="none" stroke="#2563EB" stroke-width="2.2" points="${poly}"/>
        ${pts.map((p) => `<circle cx="${p.cx}" cy="${p.cy}" r="3.5" fill="#2563EB"/>`).join("")}
        ${pts.map((p) => `<text x="${p.cx}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="#64748B">${escapeHtml(p.lbl)}</text>`).join("")}
      </svg>`;
    };
    const trendSvgHtml = buildTrendSvg(dashVm.trend7d);
    const trendSumTxt = state.lang === "en" ? `Total 7 days: Rp ${fmt(dashVm.sum7)} • ${state.sales.length} transactions` : `Total 7 hari: Rp ${fmt(dashVm.sum7)} • ${state.sales.length} transaksi`;
    const chartBox = document.getElementById("dashTrendChart");
    if (chartBox) chartBox.innerHTML = trendSvgHtml;
    const badgeEl = document.getElementById("dashTrendBadge");
    if (badgeEl) badgeEl.textContent = "Rp " + fmt(dashVm.sum7);
    const sumEl = document.getElementById("dashTrendSummary");
    if (sumEl) sumEl.textContent = trendSumTxt;

    // Dashboard Low Stock Alerts Panel (configurable placeholder threshold)
    const lowBox = document.getElementById("dashLowStockList");
    if (lowBox) {
      const lows = dashVm.lowStockItems.slice(0, 6);
      lowBox.innerHTML = lows.length ? lows.map((x) => `
        <div class="low-stock-row">
          <div><strong>${escapeHtml(x.name)}</strong><span>${escapeHtml(x.sku)} • ${locName("GUD-A1")}: ${x.gud} ${escapeHtml(x.unit)}</span></div>
          <div class="low-qty">${locName("POS-A1")}: ${x.pos}</div>
        </div>`).join("") : `<div class="hint">—</div>`;
    }

    // Executive Summary (Visual 16 — read-only from dashVm)
    const execRevEl = document.getElementById("execRev");
    if (execRevEl) {
      execRevEl.textContent = "Rp " + fmt(dashVm.periodRevenue);
      document.getElementById("execTxCount").textContent = fmt(dashVm.periodTxCount);
      document.getElementById("execAvgTicket").textContent = "Rp " + fmt(dashVm.avgTicket);
      document.getElementById("execRiskCount").textContent = fmt(dashVm.lowStockItems.length);
      document.getElementById("execTrendBadge").textContent = "Rp " + fmt(dashVm.sum7);
      document.getElementById("execTrendChart").innerHTML = trendSvgHtml;
      document.getElementById("execTrendSummary").textContent = trendSumTxt;
      document.getElementById("execCatTotal").textContent = `${dashVm.totalSku} SKU`;
      const catMeta = [
        ["STAPLES", t("catStaples"), "#2563EB"],
        ["DRINKS", t("catDrinks"), "#0891B2"],
        ["CARE", t("catCare"), "#059669"],
        ["BUNDLE", t("catBundle"), "#7C3AED"],
        ["OTHER", t("catOther"), "#94A3B8"],
        ["QRN", t("catQrn"), "#DC2626"]
      ];
      const totCat = Math.max(1, dashVm.totalSku);
      const R = 48, C = 2 * Math.PI * R;
      let offset = 0;
      const segs = catMeta.map(([k, lbl, col]) => {
        const cnt = dashVm.catCounts[k] || 0;
        const len = (cnt / totCat) * C;
        const seg = cnt > 0 ? `<circle cx="64" cy="64" r="${R}" fill="none" stroke="${col}" stroke-width="18" stroke-dasharray="${len.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}"/>` : "";
        offset += len;
        return { k, lbl, col, cnt, seg };
      });
      document.getElementById("execDonutChart").innerHTML = `
        <svg width="128" height="128" viewBox="0 0 128 128" role="img" aria-label="Category composition">
          <circle cx="64" cy="64" r="${R}" fill="none" stroke="#E9EEF5" stroke-width="18"/>
          <g transform="rotate(-90 64 64)">${segs.map((s) => s.seg).join("")}</g>
          <text x="64" y="62" text-anchor="middle" font-size="16" font-weight="700" fill="#172B4D">${dashVm.totalSku}</text>
          <text x="64" y="76" text-anchor="middle" font-size="10" fill="#64748B">SKU</text>
        </svg>
        <div class="donut-legend">${segs.map((s) => `<div class="donut-legend-row"><span><span class="donut-swatch" style="background:${s.col}"></span>${escapeHtml(s.lbl)}</span><strong>${s.cnt}</strong></div>`).join("")}</div>`;
      document.getElementById("execTopBody").innerHTML = dashVm.topProducts.length
        ? dashVm.topProducts.map((x) => `<tr><td>${escapeHtml(x.name)}</td><td class="num">${x.qty}</td><td class="num">Rp ${fmt(x.val)}</td></tr>`).join("")
        : `<tr><td colspan="3" style="color:var(--muted)">—</td></tr>`;
      document.getElementById("execRiskBody").innerHTML = dashVm.lowStockItems.length
        ? dashVm.lowStockItems.slice(0, 6).map((x) => `<tr><td>${escapeHtml(x.name)}</td><td class="num"><strong style="color:var(--red);">${x.pos}</strong></td><td class="num">${x.gud}</td></tr>`).join("")
        : `<tr><td colspan="3" style="color:var(--muted)">—</td></tr>`;
    }
    window.NEXORA_COMPUTE_DASH_VM = (period) => computeDashboardViewModel(state, period || sessionExecPeriod);

    // Sync POS Popup Bar active pills
    document.querySelectorAll("#posPopupBar [data-go]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.go === state.activeTab);
    });

    // Inventory & Transfer
    const trSkuEl = document.getElementById("trSku");
    const prevTr = trSkuEl.value;
    trSkuEl.innerHTML = state.products.map((p) => {
      const bList = state.balances.filter((b) => b.sku === p.sku);
      const summary = bList.map((b) => `${locName(b.location_id)}: ${availBal(b)}`).join(" | ") || "0";
      return `<option value="${escapeHtml(p.sku)}">${escapeHtml(p.sku)} — ${escapeHtml(p.name)} (${escapeHtml(summary)})</option>`;
    }).join("");
    if (prevTr) trSkuEl.value = prevTr;
    if (typeof updateTrStockPreview === "function") updateTrStockPreview();

    const invQ = (document.getElementById("invSearch").value || "").toLowerCase();
    const invS = document.getElementById("invStatus").value;
    const invL = document.getElementById("invLoc").value;
    const invRows = state.balances.filter((b) => {
      const p = getProd(b.sku); if (!p) return false;
      const eff = b.location_id === "QRN-A1" ? "QUARANTINE" : p.bucket;
      return (!invQ || p.sku.toLowerCase().includes(invQ) || p.name.toLowerCase().includes(invQ))
        && (invS === "ALL" || eff === invS) && (invL === "ALL" || b.location_id === invL);
    }).sort((a, b) => a.sku.localeCompare(b.sku) || a.location_id.localeCompare(b.location_id));

    document.getElementById("inventoryBody").innerHTML = invRows.map((b) => {
      const p = getProd(b.sku), isQ = b.location_id === "QRN-A1" || p.bucket === "QUARANTINE";
      const bCls = isQ ? "quarantine" : (p.bucket === "BUNDLE" ? "bundle" : "sell");
      return `<tr>
        <td>${p.sku}</td>
        <td><div class="tbl-prod-cell"><div class="tbl-thumb">${thumbInner(p, isQ)}</div><div>${p.name}${p.brand ? `<span class="prod-brand">${p.brand}</span>` : ""}</div></div></td>
        <td>${p.unit}</td>
        <td><span class="badge ${bCls}">${isQ ? t("lblQuarantine") : labelBucket(p.bucket)}</span></td>
        <td>${locName(b.location_id)}</td>
        <td class="num">${p.price ? "Rp " + fmt(p.price) : "—"}</td>
        <td class="num">${b.physical}</td><td class="num">${b.reserved}</td><td class="num"><strong>${availBal(b)}</strong></td>
        <td><div class="row-actions">
          <button class="btn sm" data-stock-card="${p.sku}">${t("btnStockCard")}</button>
          <button class="btn sm" data-edit-prod="${p.sku}">${t("btnEditImg")}</button>
          <button class="btn sm good" data-stockin="${p.sku}" data-loc="${b.location_id}">${t("btnStockIn")}</button>
          ${isQ ? `<button class="btn sm primary" data-restore="${p.sku}">${t("btnRestore")}</button>` : `<button class="btn sm danger" data-quarantine="${p.sku}" data-loc="${b.location_id}">${t("btnToQrn")}</button>`}
        </div></td>
      </tr>`;
    }).join("");

    // Reservations
    const resLocEl = document.getElementById("resLoc");
    if (!resLocEl.options.length) {
      resLocEl.innerHTML = ["GUD-A1","POS-A1","QRN-A1"].map((id) => `<option value="${id}">${locName(id)}</option>`).join("");
      resLocEl.value = "GUD-A1";
    } else {
      Array.from(resLocEl.options).forEach((o) => { o.textContent = locName(o.value); });
    }
    const selResLoc = resLocEl.value || "GUD-A1";
    const resSkuEl = document.getElementById("resSku");
    const prevResSku = resSkuEl.value;
    resSkuEl.innerHTML = state.products.map((p) => `<option value="${p.sku}">${p.sku}</option>`).join("");
    if (prevResSku) resSkuEl.value = prevResSku;
    const resQ = (document.getElementById("resSearch").value || "").toLowerCase();
    const locSell = isLocSellable(selResLoc);
    document.getElementById("resCatalog").innerHTML = state.products
      .filter((p) => !resQ || p.sku.toLowerCase().includes(resQ) || p.name.toLowerCase().includes(resQ))
      .map((p) => {
        const b = getBal(p.sku, selResLoc), a = b ? availBal(b) : 0;
        const isQ = !locSell || p.bucket === "QUARANTINE", locked = isQ || a <= 0;
        const sel = !locked && resSkuEl.value === p.sku;
        const bCls = isQ ? "quarantine" : (p.bucket === "BUNDLE" ? "bundle" : "sell");
        return `<button type="button" class="res-card ${locked ? "locked" : ""} ${sel ? "selected" : ""}" data-pick-res="${p.sku}" ${locked ? "disabled" : ""}>
          <div class="res-thumb">${thumbInner(p, isQ)}</div>
          <div class="rc-sku"><span>${p.sku}</span><span class="badge ${bCls}">${isQ ? t("lblQuarantine") : labelBucket(p.bucket)}</span></div>
          <div class="rc-name">${p.name}</div>
          <div class="rc-price">${isQ ? t("msgLockedProd") : (a <= 0 ? t("msgOutOfStock") : "Rp " + fmt(p.price))}</div>
          <div class="rc-stock">${locName(selResLoc)}: <strong>${a}</strong> ${p.unit}</div>
        </button>`;
      }).join("");
    const sp = getProd(resSkuEl.value);
    document.getElementById("resSelectedInfo").textContent = sp && locSell ? `${sp.name} (${sp.sku}) • ${locName(selResLoc)}` : (!locSell ? t("msgQuarantineBlock") : "");

    const resAct = state.reservations.filter((r) => r.status === "ACTIVE");
    const resDone = state.reservations.filter((r) => r.status === "CONSUMED");
    const recOpen = state.reconciliations.filter((r) => r.flag === "PERLU_DIPERIKSA");
    const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setText("resKpiActive", resAct.length);
    setText("resKpiPending", recOpen.length);
    setText("resKpiDone", resDone.length);
    setText("resKpiVal", "Rp " + fmt(resAct.reduce((s, r) => s + Number(r.total || 0), 0)));

    document.getElementById("resBody").innerHTML = state.reservations.map((r) => {
      const p = getProd(r.sku), cls = r.status === "ACTIVE" ? "reserved" : (r.status === "CONSUMED" ? "posted" : "quarantine");
      const meta = [r.customer ? `<strong>${r.customer}</strong>` : "", r.phone || "", r.batch_note ? `Batch: ${r.batch_note}` : "", r.due_at ? r.due_at.replace("T"," ") : ""].filter(Boolean).join(" • ");
      return `<tr>
        <td><strong>${r.order_id}</strong><div class="res-meta">${meta}</div></td>
        <td>${p ? p.name : r.sku}</td><td>${locName(r.location_id)}</td><td class="num">${r.qty}</td>
        <td><span class="badge ${cls}">${labelRes(r.status)}</span></td>
        <td><div class="row-actions">${r.status === "ACTIVE" ? `<button class="btn sm primary" data-pay-res="${r.order_id}">${t("btnPay")}</button><button class="btn sm" data-rel-res="${r.order_id}">${t("btnRelease")}</button>` : ""}<button class="btn sm" data-detail-res="${r.order_id}">${t("btnDetail")}</button><button class="btn sm" data-copy-res="${r.order_id}">${t("btnCopy")}</button></div></td>
      </tr>`;
    }).join("") || `<tr><td colspan="6" style="color:var(--muted)">—</td></tr>`;

    // Reconciliation
    document.getElementById("recBody").innerHTML = state.reconciliations.map((rc) => {
      const p = getProd(rc.sku), open = rc.flag === "PERLU_DIPERIKSA";
      return `<tr>
        <td>${rc.order_id}</td><td>${p ? p.name : rc.sku}</td><td class="num">${rc.qty}</td><td class="num">Rp ${fmt(rc.amount)}</td>
        <td><span class="badge posted">${t("statusPaid")}</span></td>
        <td><span class="badge ${open ? "quarantine" : "posted"}">${open ? t("navReconcile") : t("resSuccess")}</span></td>
        <td>${open ? `<div class="row-actions"><button class="btn sm danger" data-rec-refund="${rc.id}">${t("btnRefund")}</button><button class="btn sm good" data-rec-manual="${rc.id}">${t("btnVerifyManual")}</button></div>` : "—"}</td>
      </tr>`;
    }).join("") || `<tr><td colspan="7" style="color:var(--muted)">—</td></tr>`;

    // Purchasing, Purchase Returns (separate from Sales Returns), Customers, Finance, Assets
    document.getElementById("purBody").innerHTML = state.receivings.map((rv) => {
      const p = getProd(rv.sku);
      return `<tr><td><strong>${rv.id || "—"}</strong></td><td>${rv.ts.replace("T"," ").slice(0,16)}</td><td>${rv.supplier}</td><td>${rv.docNo || "—"}</td><td>${p ? p.name : rv.sku}</td><td>${locName(rv.locId)}</td><td class="num">${rv.qty}</td><td class="num">Rp ${fmt(rv.cost)}</td></tr>`;
    }).join("") || `<tr><td colspan="8" style="color:var(--muted)">—</td></tr>`;

    const prBodyEl = document.getElementById("purchaseReturnBody");
    if (prBodyEl) {
      prBodyEl.innerHTML = state.purchaseReturns.map((pr) => {
        const itemsText = (pr.items || []).map((it) => `${it.name || it.sku} ×${it.qty}`).join(", ");
        const stCls = pr.status === "RECORDED" ? "reserved" : "bundle";
        return `<tr>
          <td><strong>${pr.id}</strong></td>
          <td>${pr.sourceReceivingId}</td>
          <td>${itemsText}</td>
          <td><span class="badge ${stCls}">${pr.status}</span></td>
          <td><span class="maturity-pill maturity-pending">${pr.decisionStatus}</span></td>
          <td>${labelRole(pr.actor)}</td>
          <td>${(pr.timestamp || "").replace("T"," ").slice(0,19)}</td>
          <td>${pr.auditRef || "—"}</td>
        </tr>`;
      }).join("") || `<tr><td colspan="8" style="color:var(--muted)">—</td></tr>`;
    }

    const custSel = document.getElementById("posCustomer"), prevCust = custSel.value;
    custSel.innerHTML = `<option value="WALKIN">${t("walkIn")}</option>` + state.customers.map((c) => `<option value="${c.id}">${c.name} (${c.phone})</option>`).join("");
    if (prevCust) custSel.value = prevCust;
    document.getElementById("custBody").innerHTML = state.customers.map((c) => `<tr><td><strong>${escapeHtml(c.name)}</strong></td><td>${escapeHtml(c.phone)}</td><td>${escapeHtml(c.note || "—")}</td><td><button type="button" class="btn sm" data-detail-cust="${escapeHtml(c.id)}">${t("btnDetail")}</button></td></tr>`).join("");

    const purchaseSpend = state.receivings.reduce((s, r) => s + r.qty * r.cost, 0);
    const expTotal = state.expenses.reduce((s, e) => s + e.amount, 0);
    document.getElementById("finCashIn").textContent = "Rp " + fmt(netSales);
    document.getElementById("finPurchase").textContent = "Rp " + fmt(purchaseSpend);
    document.getElementById("finExpense").textContent = "Rp " + fmt(expTotal);
    document.getElementById("finNet").textContent = "Rp " + fmt(netSales - purchaseSpend - expTotal);
    document.getElementById("expBody").innerHTML = state.expenses.map((e) => `<tr><td>${e.ts.replace("T"," ").slice(0,16)}</td><td>${e.title}</td><td class="num">Rp ${fmt(e.amount)}</td></tr>`).join("");

    document.getElementById("assetBody").innerHTML = state.assets.map((a) => `<tr><td><strong>${a.name}</strong></td><td><span class="badge ${a.cond === "GOOD" ? "posted" : "reserved"}">${a.cond === "GOOD" ? t("condGood") : t("condService")}</span></td><td class="num">Rp ${fmt(a.value)}</td></tr>`).join("");

    // Reports & Audit
    // Reports & Analytics (PDF Visual 09/23 — read-only real local data)
    const rPeriod = document.getElementById("repPeriod")?.value || "7d";
    const rCat = document.getElementById("repCatFilter")?.value || "ALL";
    const rPay = document.getElementById("repPayFilter")?.value || "ALL";
    const nowRep = new Date();
    const todayRepKey = localDateKey(nowRep);
    const dayKeysRep = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(nowRep.getFullYear(), nowRep.getMonth(), nowRep.getDate() - i);
      dayKeysRep.push({
        key: localDateKey(d),
        lbl: d.toLocaleDateString(state.lang === "en" ? "en-US" : "id-ID", { day: "2-digit", month: "short" })
      });
    }
    const daySetRep = new Set(dayKeysRep.map((d) => d.key));
    const repSales = state.sales.filter((s) => {
      const dk = localDateKey(s.ts);
      if (rPeriod === "today" && dk !== todayRepKey) return false;
      if (rPeriod === "7d" && !daySetRep.has(dk)) return false;
      if (rPay !== "ALL" && s.method !== rPay) return false;
      if (rCat !== "ALL") {
        const hasCat = (s.items || []).some((it) => prodCategory(getProd(it.sku)) === rCat);
        if (!hasCat) return false;
      }
      return true;
    });
    const repTotalRev = repSales.reduce((a, s) => a + saleNet(s), 0);
    const repTxCount = repSales.length;
    const repAvg = repTxCount ? Math.round(repTotalRev / repTxCount) : 0;
    const rkS = document.getElementById("repKpiSales");
    if (rkS) {
      rkS.textContent = "Rp " + fmt(repTotalRev);
      document.getElementById("repKpiSalesNote").textContent = `${repTxCount} transaksi • filter aktif`;
      document.getElementById("repKpiTx").textContent = fmt(repTxCount);
      document.getElementById("repKpiAvg").textContent = `Rata-rata: Rp ${fmt(repAvg)}`;
      document.getElementById("repTrendBadge").textContent = "Rp " + fmt(repTotalRev);
    }

    const soldMap = {};
    const catRevMap = {};
    repSales.forEach((s) => (s.items || []).forEach((i) => {
      const nq = (Number(i.qty) || 0) - (Number(i.returned_qty) || 0);
      if (nq <= 0) return;
      const val = nq * (Number(i.price) || 0);
      if (!soldMap[i.sku]) soldMap[i.sku] = { name: i.name, qty: 0, val: 0 };
      soldMap[i.sku].qty += nq; soldMap[i.sku].val += val;
      const ck = prodCategory(getProd(i.sku));
      catRevMap[ck] = (catRevMap[ck] || 0) + val;
    }));
    document.getElementById("repTopBody").innerHTML = Object.values(soldMap).sort((a,b) => b.qty - a.qty).slice(0,5)
      .map((x) => `<tr><td>${escapeHtml(x.name)}</td><td class="num">${x.qty}</td><td class="num">Rp ${fmt(x.val)}</td></tr>`).join("") || `<tr><td colspan="3" style="color:var(--muted)">—</td></tr>`;

    // Category Revenue Table
    const repCatBody = document.getElementById("repCatBody");
    if (repCatBody) {
      const catNames = { STAPLES: t("catStaples"), DRINKS: t("catDrinks"), CARE: t("catCare"), BUNDLE: t("catBundle"), OTHER: t("catOther"), QRN: t("catQrn") };
      const totCatVal = Math.max(1, Object.values(catRevMap).reduce((a, b) => a + b, 0));
      const rowsCat = Object.entries(catRevMap).sort((a, b) => b[1] - a[1]);
      repCatBody.innerHTML = rowsCat.length
        ? rowsCat.map(([k, v]) => `<tr><td>${escapeHtml(catNames[k] || k)}</td><td class="num">Rp ${fmt(v)}</td><td class="num">${((v / totCatVal) * 100).toFixed(1)}%</td></tr>`).join("")
        : `<tr><td colspan="3" style="color:var(--muted)">—</td></tr>`;
    }

    // Combo Bar + Line SVG Trend Chart
    const comboBox = document.getElementById("repTrendCombo");
    if (comboBox) {
      const ptsData = dayKeysRep.map((d) => {
        const daySales = repSales.filter((s) => localDateKey(s.ts) === d.key);
        return { lbl: d.lbl, rev: daySales.reduce((a, s) => a + saleNet(s), 0), cnt: daySales.length };
      });
      const maxR = Math.max(100000, ...ptsData.map((d) => d.rev));
      const W = 440, H = 162, padL = 14, padR = 14, padT = 20, padB = 28, bw = 30;
      const step = (W - padL - padR) / 7;
      const pts = ptsData.map((d, i) => {
        const cx = padL + step * i + step / 2;
        const bh = Math.max(3, Math.round((d.rev / maxR) * (H - padT - padB)));
        return { ...d, cx, cy: H - padB - bh, bh };
      });
      const poly = pts.map((p) => `${p.cx},${p.cy}`).join(" ");
      comboBox.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Daily sales bar and line chart">
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#CBD5E1" stroke-width="1"/>
        ${pts.map((p) => `<rect x="${p.cx - bw / 2}" y="${p.cy}" width="${bw}" height="${p.bh}" rx="6" fill="#DCEEFF" stroke="#2563EB" stroke-opacity="0.3"/>`).join("")}
        <polyline fill="none" stroke="#7C3AED" stroke-width="2.1" points="${poly}"/>
        ${pts.map((p) => `<circle cx="${p.cx}" cy="${p.cy}" r="3.4" fill="#7C3AED"/>`).join("")}
        ${pts.map((p) => `<text x="${p.cx}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="#475569">${escapeHtml(p.lbl)}</text>`).join("")}
      </svg>`;
    }

    // Insights Box
    const insBox = document.getElementById("repInsightBox");
    if (insBox) {
      const topCat = Object.entries(catRevMap).sort((a, b) => b[1] - a[1])[0];
      const lowCnt = state.products.filter((p) => p.bucket !== "QUARANTINE").filter((p) => availBal(getBal(p.sku, "POS-A1") || { physical: 0, reserved: 0 }) <= lowStockThreshold).length;
      insBox.innerHTML = `
        <div class="rep-insight-item"><strong>${t("repTotalSales")}:</strong> Rp ${fmt(repTotalRev)} (${repTxCount} tx)</div>
        <div class="rep-insight-item"><strong>${t("repCatLbl")}:</strong> ${topCat ? escapeHtml(topCat[0]) + " — Rp " + fmt(topCat[1]) : "—"}</div>
        <div class="rep-insight-item"><strong>${t("locPos")}:</strong> ${lowCnt} item di bawah batas demo</div>
        <div class="sim-security-note" style="margin-top:6px;">${escapeHtml(t("matDec04Short"))} — Laba Kotor &amp; Margin tidak dihitung sebelum rumus disetujui.</div>`;
    }

    // Store Performance Table
    const stBody = document.getElementById("repStoreBody");
    if (stBody) {
      stBody.innerHTML = `<tr><td><strong>${escapeHtml(t("storeNameMock"))}</strong><span class="prod-brand">Simulasi Lokal</span></td><td class="num">Rp ${fmt(repTotalRev)}</td><td class="num">${repTxCount}</td></tr>`;
    }

    // Payment Method Donut SVG
    const payDonut = document.getElementById("repPayDonut");
    if (payDonut) {
      const pmMeta = [["CASH", t("payCash"), "#2563EB"], ["QRIS", "QRIS", "#059669"], ["TRANSFER", t("payTransfer"), "#D97706"], ["CARD", t("payCard"), "#7C3AED"], ["EWALLET", t("payEwallet"), "#0891B2"]];
      const pmVals = pmMeta.map(([k, lbl, col]) => ({ k, lbl, col, val: repSales.filter((s) => s.method === k).reduce((a, s) => a + saleNet(s), 0) }));
      const sumPm = Math.max(1, pmVals.reduce((a, x) => a + x.val, 0));
      const R = 44, C = 2 * Math.PI * R; let off = 0;
      const segs = pmVals.map((x) => {
        const len = (x.val / sumPm) * C;
        const svg = x.val > 0 ? `<circle cx="58" cy="58" r="${R}" fill="none" stroke="${x.col}" stroke-width="16" stroke-dasharray="${len.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"/>` : "";
        off += len;
        return { ...x, svg, pct: repTotalRev > 0 ? ((x.val / sumPm) * 100).toFixed(1) : "0.0" };
      });
      payDonut.innerHTML = `<svg width="116" height="116" viewBox="0 0 116 116" role="img" aria-label="Payment mix donut">
        <circle cx="58" cy="58" r="${R}" fill="none" stroke="#E9EEF5" stroke-width="16"/>
        <g transform="rotate(-90 58 58)">${segs.map((s) => s.svg).join("")}</g>
        <text x="58" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#172B4D">Rp ${fmt(repTotalRev)}</text>
        <text x="58" y="69" text-anchor="middle" font-size="9" fill="#475569">Total</text>
      </svg>
      <div class="donut-legend">${segs.map((s) => `<div class="donut-legend-row"><span><span class="donut-swatch" style="background:${s.col}"></span>${escapeHtml(s.lbl)}</span><strong>${s.pct}%</strong></div>`).join("")}</div>`;
    }
    document.getElementById("repLowBody").innerHTML = state.products.filter((p) => p.bucket !== "QUARANTINE")
      .map((p) => ({ name: p.name, pos: availBal(getBal(p.sku,"POS-A1")||{physical:0,reserved:0}), gud: availBal(getBal(p.sku,"GUD-A1")||{physical:0,reserved:0}) }))
      .filter((x) => x.pos <= lowStockThreshold).sort((a,b) => a.pos - b.pos).slice(0, 10)
      .map((x) => `<tr><td>${x.name}</td><td class="num"><strong style="color:var(--red);">${x.pos}</strong></td><td class="num">${x.gud}</td></tr>`).join("");
    // Phase 3: Purchasing Supplier Cards & Return Queue Badge (Visual 02, 17, 08)
    const purRetBadge = document.getElementById("purRetQueueBadge");
    if (purRetBadge) purRetBadge.textContent = `${t("lblSalesRetShort")}: ${state.returns.length} • ${t("lblPurRefShort")}: ${(state.purchaseReturns || []).length}`;
    const supGrid = document.getElementById("supplierGrid");
    if (supGrid) {
      const supMap = {};
      state.receivings.forEach((rv) => {
        const key = rv.supplier || "—";
        if (!supMap[key]) supMap[key] = { name: key, docs: 0, totalQty: 0, totalVal: 0 };
        supMap[key].docs += 1;
        supMap[key].totalQty += Number(rv.qty) || 0;
        supMap[key].totalVal += (Number(rv.qty) || 0) * (Number(rv.cost) || 0);
      });
      const list = Object.values(supMap);
      const purKS = document.getElementById("purKpiSup");
      if (purKS) {
        purKS.textContent = String(list.length);
        document.getElementById("purKpiDocs").textContent = String(state.receivings.length);
        document.getElementById("purKpiUnits").textContent = fmt(state.receivings.reduce((a, r) => a + (Number(r.qty) || 0), 0));
        document.getElementById("purKpiSpend").textContent = "Rp " + fmt(state.receivings.reduce((a, r) => a + (Number(r.qty) || 0) * (Number(r.cost) || 0), 0));
      }
      supGrid.innerHTML = list.length
        ? list.map((sp) => `<button type="button" class="supplier-card" data-detail-supplier="${escapeHtml(sp.name)}"><strong>${escapeHtml(sp.name)}</strong><span>${sp.docs} RCV • ${sp.totalQty} unit • Rp ${fmt(sp.totalVal)}</span></button>`).join("")
        : `<div class="hint">—</div>`;
    }

    // PDF Visual 12: Inventory 4 KPI + Status Donut + Low Stock
    const invKS = document.getElementById("invKpiSku");
    if (invKS) {
      invKS.textContent = String(dashVm.totalSku);
      document.getElementById("invKpiAvail").textContent = fmt(dashVm.totalSellable);
      document.getElementById("invKpiRes").textContent = fmt(dashVm.reservedTotal);
      document.getElementById("invKpiQrn").textContent = fmt(dashVm.totalQuarantinePhysical);
      const totU = dashVm.totalSellable + dashVm.reservedTotal + dashVm.totalQuarantinePhysical;
      const badgeU = document.getElementById("invDonutBadge");
      if (badgeU) badgeU.textContent = `${fmt(totU)} unit`;
      const idEl = document.getElementById("invStatusDonut");
      if (idEl) {
        const segSrc = [
          [t("kpiSellable"), dashVm.totalSellable, "#059669"],
          [t("kpiReserved"), dashVm.reservedTotal, "#D97706"],
          [t("kpiQuarantine"), dashVm.totalQuarantinePhysical, "#DC2626"]
        ];
        const den = Math.max(1, totU), R = 42, C = 2 * Math.PI * R; let off = 0;
        const segs = segSrc.map(([lbl, val, col]) => {
          const len = (val / den) * C;
          const svg = val > 0 ? `<circle cx="56" cy="56" r="${R}" fill="none" stroke="${col}" stroke-width="15" stroke-dasharray="${len.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"/>` : "";
          off += len;
          return { lbl, val, col, svg };
        });
        idEl.innerHTML = `<svg width="112" height="112" viewBox="0 0 112 112" role="img" aria-label="Inventory status mix">
          <circle cx="56" cy="56" r="${R}" fill="none" stroke="#E9EEF5" stroke-width="15"/>
          <g transform="rotate(-90 56 56)">${segs.map((s) => s.svg).join("")}</g>
          <text x="56" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#172B4D">${fmt(totU)}</text>
          <text x="56" y="67" text-anchor="middle" font-size="9" fill="#475569">unit</text>
        </svg>
        <div class="donut-legend">${segs.map((s) => `<div class="donut-legend-row"><span><span class="donut-swatch" style="background:${s.col}"></span>${escapeHtml(s.lbl)}</span><strong>${fmt(s.val)}</strong></div>`).join("")}</div>`;
      }
      const invLow = document.getElementById("invLowList");
      if (invLow) {
        invLow.innerHTML = dashVm.lowStockItems.slice(0, 4).map((x) => `<div class="low-stock-row"><div><strong>${escapeHtml(x.name)}</strong><span>${escapeHtml(x.sku)} • ${locName("GUD-A1")}: ${x.gud}</span></div><div class="low-qty">${locName("POS-A1")}: ${x.pos}</div></div>`).join("") || `<div class="hint">—</div>`;
      }
    }

    // PDF Visual 07/20: Customers 4 KPI + Segmentation Donut
    const cKT = document.getElementById("custKpiTotal");
    if (cKT) {
      const buyers = state.customers.filter((c) => state.sales.some((s) => s.customer_name === c.name));
      const cSpend = state.sales.filter((s) => state.customers.some((c) => c.name === s.customer_name)).reduce((a, s) => a + saleNet(s), 0);
      const nonBuy = Math.max(0, state.customers.length - buyers.length);
      cKT.textContent = String(state.customers.length);
      document.getElementById("custKpiActive").textContent = String(buyers.length);
      document.getElementById("custKpiSpend").textContent = "Rp " + fmt(cSpend);
      const cdEl = document.getElementById("custSegDonut");
      if (cdEl) {
        const den = Math.max(1, state.customers.length), R = 38, C = 2 * Math.PI * R;
        const l1 = (buyers.length / den) * C, l2 = (nonBuy / den) * C;
        cdEl.innerHTML = `<svg width="98" height="98" viewBox="0 0 98 98" role="img" aria-label="Customer segmentation">
          <circle cx="49" cy="49" r="${R}" fill="none" stroke="#E9EEF5" stroke-width="14"/>
          <g transform="rotate(-90 49 49)">
            ${buyers.length > 0 ? `<circle cx="49" cy="49" r="${R}" fill="none" stroke="#059669" stroke-width="14" stroke-dasharray="${l1.toFixed(2)} ${C.toFixed(2)}"/>` : ""}
            ${nonBuy > 0 ? `<circle cx="49" cy="49" r="${R}" fill="none" stroke="#94A3B8" stroke-width="14" stroke-dasharray="${l2.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-l1).toFixed(2)}"/>` : ""}
          </g>
          <text x="49" y="53" text-anchor="middle" font-size="14" font-weight="700" fill="#172B4D">${state.customers.length}</text>
        </svg>
        <div class="donut-legend">
          <div class="donut-legend-row"><span><span class="donut-swatch" style="background:#059669"></span>${escapeHtml(t("custKpiActive"))}</span><strong>${buyers.length}</strong></div>
          <div class="donut-legend-row"><span><span class="donut-swatch" style="background:#94A3B8"></span>Terdaftar Belum Belanja</span><strong>${nonBuy}</strong></div>
        </div>`;
      }
    }

    // Phase 3: Finance simulated accounts (Visual 13)
    const finCashEl = document.getElementById("finAccCash");
    const finBankEl = document.getElementById("finAccBank");
    if (finCashEl && finBankEl) {
      const cSales = state.sales.filter((s) => s.method === "CASH").reduce((a, s) => a + saleNet(s), 0);
      const ncSales = state.sales.filter((s) => s.method !== "CASH").reduce((a, s) => a + saleNet(s), 0);
      finCashEl.textContent = "Rp " + fmt(cSales);
      finBankEl.textContent = "Rp " + fmt(ncSales);
    }
    const finDonut = document.getElementById("finFlowDonut");
    if (finDonut) {
      const fMeta = [
        [t("finCashIn"), Math.max(0, netSales), "#059669"],
        [t("finPurchase"), Math.max(0, purchaseSpend), "#D97706"],
        [t("finExpense"), Math.max(0, expTotal), "#DC2626"]
      ];
      const fTot = fMeta.reduce((a, x) => a + x[1], 0);
      const fDen = Math.max(1, fTot), R = 42, C = 2 * Math.PI * R; let fOff = 0;
      const segs = fMeta.map(([lbl, val, col]) => {
        const len = (val / fDen) * C;
        const svg = val > 0 ? `<circle cx="56" cy="56" r="${R}" fill="none" stroke="${col}" stroke-width="15" stroke-dasharray="${len.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-fOff).toFixed(2)}"/>` : "";
        fOff += len;
        return { lbl, val, col, svg };
      });
      finDonut.innerHTML = `<svg width="112" height="112" viewBox="0 0 112 112" role="img" aria-label="Cash flow composition">
        <circle cx="56" cy="56" r="${R}" fill="none" stroke="#E9EEF5" stroke-width="15"/>
        <g transform="rotate(-90 56 56)">${segs.map((s) => s.svg).join("")}</g>
        <text x="56" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#172B4D">${fTot > 0 ? "Rp " + fmt(fTot) : "Rp 0"}</text>
      </svg>
      <div class="donut-legend">${segs.map((s) => `<div class="donut-legend-row"><span><span class="donut-swatch" style="background:${s.col}"></span>${escapeHtml(s.lbl)}</span><strong>Rp ${fmt(s.val)}</strong></div>`).join("")}</div>`;
    }

    // Phase 3: Reports Payment Analytics Bar SVG (Visual 23)
    const repChart = document.getElementById("repSalesChart");
    if (repChart) {
      const methods = ["CASH", "QRIS", "TRANSFER", "CARD", "EWALLET"];
      const vals = methods.map((m) => ({
        m,
        lbl: labelMethod(m),
        val: state.sales.filter((s) => s.method === m).reduce((a, s) => a + saleNet(s), 0)
      }));
      const maxV = Math.max(50000, ...vals.map((v) => v.val));
      const W = 520, H = 132, padL = 16, padR = 16, padT = 18, padB = 26, bw = 54;
      const step = (W - padL - padR) / methods.length;
      repChart.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Sales by payment method">
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#CBD5E1" stroke-width="1"/>
        ${vals.map((v, i) => {
          const cx = padL + step * i + step / 2;
          const bh = Math.max(3, Math.round((v.val / maxV) * (H - padT - padB)));
          const cy = H - padB - bh;
          return `<rect x="${cx - bw / 2}" y="${cy}" width="${bw}" height="${bh}" rx="6" fill="#DCEEFF" stroke="#2563EB" stroke-opacity="0.35"/>
            <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="9.5" fill="#172B4D">${v.val > 0 ? "Rp " + fmt(v.val) : "0"}</text>
            <text x="${cx}" y="${H - 8}" text-anchor="middle" font-size="10.2" fill="#64748B">${escapeHtml(v.lbl)}</text>`;
        }).join("")}
      </svg>`;
    }

    const af = document.getElementById("auditFilter").value;
    const aq = (document.getElementById("auditSearch")?.value || "").toLowerCase();
    document.getElementById("auditBody").innerHTML = state.audit.filter((a) =>
      (af === "ALL" || a.result === af) &&
      (!aq || (a.action || "").toLowerCase().includes(aq) || (a.target || "").toLowerCase().includes(aq) || (a.note || "").toLowerCase().includes(aq))
    ).slice(0, 100)
      .map((a) => `<tr><td>${escapeHtml(a.ts.replace("T"," ").slice(0,19))}</td><td>${escapeHtml(a.action)}</td><td>${escapeHtml(a.target)}</td><td><span class="badge ${a.result === "Berhasil" ? "posted" : "quarantine"}">${a.result === "Berhasil" ? t("resSuccess") : t("resDenied")}</span></td><td>${escapeHtml(a.note)}</td></tr>`).join("");

    // POS 3-Column Category Sidebar
    const catListEl = document.getElementById("posCatList");
    if (catListEl) {
      const counts = { ALL: state.products.length, STAPLES: 0, DRINKS: 0, CARE: 0, BUNDLE: 0, OTHER: 0, QRN: 0 };
      state.products.forEach((p) => { const c = prodCategory(p); counts[c] = (counts[c] || 0) + 1; });
      const cats = [
        ["ALL", "catAll"], ["STAPLES", "catStaples"], ["DRINKS", "catDrinks"],
        ["CARE", "catCare"], ["BUNDLE", "catBundle"], ["OTHER", "catOther"], ["QRN", "catQrn"]
      ];
      catListEl.innerHTML = cats.map(([k, lk]) => `<button type="button" class="pos-cat-btn ${posCatFilter === k ? "active" : ""}" data-pos-cat="${k}"><span>${t(lk)}</span><span class="nav-count">${counts[k] || 0}</span></button>`).join("");
      catListEl.querySelectorAll("[data-pos-cat]").forEach((btn) => {
        btn.onclick = () => { posCatFilter = btn.dataset.posCat; renderAll(); };
      });
    }
    const curPay = document.getElementById("posMethod")?.value || "CASH";
    document.querySelectorAll("#posPayPills .pay-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.payMethod === curPay);
    });

    // POS Catalog & Cart
    const posQ = (document.getElementById("posSearch").value || "").toLowerCase();
    const posF = document.getElementById("posFilter").value;
    document.getElementById("posCatalog").innerHTML = state.products
      .filter((p) => (!posQ || p.sku.toLowerCase().includes(posQ) || p.name.toLowerCase().includes(posQ)) && (posF === "ALL" || p.bucket === posF) && (posCatFilter === "ALL" || prodCategory(p) === posCatFilter))
      .map((p) => {
        const b = p.bucket === "QUARANTINE" ? getBal(p.sku, "QRN-A1") : getBal(p.sku, "POS-A1");
        const gud = getBal(p.sku, "GUD-A1"), a = b ? availBal(b) : 0, locked = p.bucket === "QUARANTINE" || a <= 0;
        const bCls = p.bucket === "QUARANTINE" ? "quarantine" : (p.bucket === "BUNDLE" ? "bundle" : "sell");
        return `<button class="prod-card ${locked ? "locked" : ""}" data-add="${p.sku}" ${locked ? "disabled" : ""}>
          <div class="pos-thumb">${thumbInner(p, p.bucket === "QUARANTINE")}</div>
          <div class="p-sku"><span>${p.sku}</span><span class="badge ${bCls}">${labelBucket(p.bucket)}</span></div>
          <div class="p-name">${p.name}${p.brand ? `<span class="prod-brand">${p.brand}</span>` : ""}</div>
          <div class="p-price">${p.bucket === "QUARANTINE" ? t("msgLockedProd") : (a <= 0 ? t("msgOutOfStock") : "Rp " + fmt(p.price))}</div>
          <div class="p-stock">${locName("POS-A1")}: <strong>${a}</strong>${gud ? ` • ${locName("GUD-A1")}: ${availBal(gud)}` : ""}</div>
        </button>`;
      }).join("");

    document.getElementById("cartItems").innerHTML = state.cart.length ? state.cart.map((i) => `
      <div class="cart-row">
        <div><div class="c-name">${i.name}</div><div class="c-sub">Rp ${fmt(i.price)} × ${i.qty} = Rp ${fmt(i.price * i.qty)}</div></div>
        <div class="qty-ctrl"><button data-dec="${i.sku}">−</button><span>${i.qty}</span><button data-inc="${i.sku}">+</button><button data-del="${i.sku}" style="color:var(--red);">×</button></div>
      </div>`).join("") : `<div class="hint" style="text-align:center;padding:10px 0;">${t("msgEmptyCart")}</div>`;

    document.getElementById("cartSubtotal").textContent = "Rp " + fmt(cartSubtotal());
    document.getElementById("cartDiscount").textContent = "Rp " + fmt(cartDiscount());
    document.getElementById("cartGrandTotal").textContent = "Rp " + fmt(cartTotal());
    updateChangeDisplay();

    // POS Shift & History
    const cashSales = state.sales.filter((s) => s.method === "CASH").reduce((s, x) => s + x.total, 0);
    const nonCash = state.sales.filter((s) => s.method !== "CASH").reduce((s, x) => s + x.total, 0);
    const cashRef = state.returns.filter((r) => r.method === "CASH").reduce((s, x) => s + x.amount, 0);
    const exp = Number(state.shiftOpening || 0) + cashSales - cashRef;
    document.getElementById("shCashSales").textContent = "Rp " + fmt(cashSales);
    document.getElementById("shNonCashSales").textContent = "Rp " + fmt(nonCash);
    document.getElementById("shCashRefund").textContent = "Rp " + fmt(cashRef);
    document.getElementById("shExpected").textContent = "Rp " + fmt(exp);
    if (document.activeElement !== document.getElementById("shiftOpening")) document.getElementById("shiftOpening").value = state.shiftOpening;
    updateShiftDiff(exp);
    document.getElementById("shiftHistBody").innerHTML = state.shifts.map((sh) => `<tr><td>${sh.ts.replace("T"," ").slice(0,19)}</td><td>${sh.role}</td><td class="num">Rp ${fmt(sh.expected)}</td><td class="num">Rp ${fmt(sh.counted)}</td><td class="num">${sh.diffLabel}</td></tr>`).join("") || `<tr><td colspan="5" style="color:var(--muted)">—</td></tr>`;

    // Mobile sticky cart bar sync (Visual 30)
    const mCartCntEl = document.getElementById("mCartCount");
    const mCartTotEl = document.getElementById("mCartTotal");
    if (mCartCntEl) mCartCntEl.textContent = String(cartCount());
    if (mCartTotEl) mCartTotEl.textContent = "Rp " + fmt(cartTotal());

    // POS History filterable table (Visual 26)
    const hQ = (document.getElementById("histSearch")?.value || "").toLowerCase();
    const hM = document.getElementById("histMethod")?.value || "ALL";
    const filtSales = state.sales.filter((s) =>
      (hM === "ALL" || s.method === hM) &&
      (!hQ || (s.sale_no || "").toLowerCase().includes(hQ) || (s.customer_name || "").toLowerCase().includes(hQ))
    );
    document.getElementById("posHistoryBody").innerHTML = filtSales.map((s) => {
      const st = saleStatus(s), canRet = (s.returned_total || 0) < s.total;
      return `<tr><td>${escapeHtml(s.sale_no)}</td><td>${escapeHtml(s.customer_name || t("walkIn"))}</td><td>${labelMethod(s.method)}</td><td><span class="badge ${st.cls}">${st.label}</span></td><td class="num">Rp ${fmt(saleNet(s))}</td><td><div class="row-actions"><button type="button" class="btn sm" data-detail-sale="${escapeHtml(s.sale_no)}">${t("btnDetail")}</button>${canRet ? `<button class="btn sm warn" data-ret-sale="${escapeHtml(s.sale_no)}">${t("btnReturn")}</button>` : ""}</div></td></tr>`;
    }).join("") || `<tr><td colspan="6" style="color:var(--muted)">—</td></tr>`;
    // Update unread notification badge count
    if (typeof updateNotifBadge === "function") updateNotifBadge();

    bindDynamicEvents();
  }

  function updateChangeDisplay() {
    const total = cartTotal(), paid = Number(document.getElementById("posCashIn").value || 0);
    const row = document.getElementById("changeRow"), out = document.getElementById("posChange");
    if (!total) { row.className = "summary-row"; out.textContent = "Rp 0"; return; }
    const d = paid - total;
    row.className = d >= 0 ? "summary-row change" : "summary-row short";
    out.textContent = d >= 0 ? "Rp " + fmt(d) : `-Rp ${fmt(Math.abs(d))}`;
  }
  function updateShiftDiff(exp) {
    const raw = document.getElementById("shiftCounted").value;
    const row = document.getElementById("shDiffRow"), out = document.getElementById("shDiff");
    if (raw === "") { row.className = "summary-row"; out.textContent = "—"; return; }
    const d = Number(raw) - exp;
    row.className = d < 0 ? "summary-row short" : "summary-row change";
    out.textContent = d === 0 ? "Rp 0" : (d > 0 ? `+Rp ${fmt(d)}` : `-Rp ${fmt(Math.abs(d))}`);
  }
  function addToCart(sku) {
    if (!guardRecovery("addToCart")) return;
    const p = getProd(sku), b = getBal(sku, "POS-A1");
    if (!p || p.bucket === "QUARANTINE" || !b || availBal(b) <= 0) { toast(t("msgQuarantineBlock")); return; }
    const ex = state.cart.find((c) => c.sku === sku), nq = (ex ? ex.qty : 0) + 1;
    if (nq > availBal(b)) { toast(`${p.name}: max ${availBal(b)}`); return; }
    if (ex) ex.qty = nq; else state.cart.push({ sku: p.sku, name: p.name, unit: p.unit, price: p.price, qty: 1 });
    saveState();
    document.getElementById("posCashIn").value = cartTotal();
    renderAll();
  }
  function showReceipt(s) {
    const lines = s.items.map((i) => `<div class="r-row"><span>${i.name} (${i.qty}×)</span><span>Rp ${fmt(i.price * i.qty)}</span></div>`).join("");
    document.getElementById("receiptBox").innerHTML = `
      <h4>NEXORA by AXIRON</h4><div class="r-center">${t("statusPaid")}</div>
      <div class="r-row"><span>${t("colReceiptNo")}</span><span>${s.sale_no}</span></div>
      <div class="r-row"><span>${t("colCustomer")}</span><span>${s.customer_name || t("walkIn")}</span></div>
      <div class="r-row"><span>${t("colPayment")}</span><span>${labelMethod(s.method)}</span></div>
      <hr/>${lines}<hr/>
      ${s.discount ? `<div class="r-row"><span>${t("sumDiscount")}</span><span>-Rp ${fmt(s.discount)}</span></div>` : ""}
      <div class="r-row r-bold"><span>${t("sumTotal")}</span><span>Rp ${fmt(s.total)}</span></div>
      <div class="r-row"><span>${t("lblCashIn")}</span><span>Rp ${fmt(s.paid)}</span></div>
      <div class="r-row"><span>${t("sumChange")}</span><span>Rp ${fmt(s.change)}</span></div>`;
    document.getElementById("receiptModal").classList.add("open");
  }

  // Modals: Product / Receive / Return
  let pmMode = "ADD", pmEditSku = null, pmTempImg = null, retSaleNo = null;
  const renderPmPreview = () => {
    document.getElementById("pmPreview").innerHTML = pmTempImg ? `<img src="${pmTempImg}" alt="Product preview" />` : svgForBucket(false, document.getElementById("pmBucket").value === "BUNDLE");
  };
  const openAddProduct = () => {
    if (!requireAdmin(t("btnAddProd"))) return;
    pmMode = "ADD"; pmEditSku = null; pmTempImg = null;
    let mx = 0; state.products.forEach((p) => { const m = /^SKU-(\d+)$/i.exec(p.sku); if (m) mx = Math.max(mx, parseInt(m[1], 10)); });
    document.getElementById("pmTitle").textContent = t("btnAddProd");
    document.getElementById("pmSku").value = `SKU-${String(mx + 1).padStart(3, "0")}`; document.getElementById("pmSku").disabled = false;
    document.getElementById("pmName").value = ""; document.getElementById("pmBrand").value = ""; document.getElementById("pmUnit").value = "Pcs";
    document.getElementById("pmCategory").value = "STAPLES";
    document.getElementById("pmPrice").value = ""; document.getElementById("pmInitStockRow").style.display = "grid";
    document.getElementById("pmFile").value = ""; document.getElementById("pmLog").textContent = "";
    renderPmPreview(); document.getElementById("productModal").classList.add("open");
  };
  const openEditProduct = (sku) => {
    if (!requireOwner(t("btnEditImg"))) return;
    const p = getProd(sku); pmMode = "EDIT"; pmEditSku = sku; pmTempImg = p.image || null;
    document.getElementById("pmTitle").textContent = `${t("btnEditImg")} (${p.sku})`;
    document.getElementById("pmSku").value = p.sku; document.getElementById("pmSku").disabled = true;
    document.getElementById("pmName").value = p.name; document.getElementById("pmBrand").value = p.brand || "";
    document.getElementById("pmUnit").value = p.unit; document.getElementById("pmPrice").value = p.price || 0;
    const catSel = document.getElementById("pmCategory");
    if (catSel) catSel.value = ["STAPLES","DRINKS","CARE","BUNDLE","OTHER"].includes(prodCategory(p)) ? prodCategory(p) : "OTHER";
    if (!Array.from(document.getElementById("pmUnit").options).some((o) => o.value === p.unit) && p.unit) {
      const opt = document.createElement("option"); opt.value = p.unit; opt.textContent = p.unit;
      document.getElementById("pmUnit").appendChild(opt);
      document.getElementById("pmUnit").value = p.unit;
    }
    document.getElementById("pmInitStockRow").style.display = "none"; document.getElementById("pmFile").value = "";
    renderPmPreview(); document.getElementById("productModal").classList.add("open");
  };
  const openReceive = () => {
    if (!requireAdmin(t("btnReceive"))) return;
    document.getElementById("rcvSku").innerHTML = state.products.filter((p) => p.bucket !== "QUARANTINE").map((p) => `<option value="${p.sku}">${p.sku} — ${p.name}</option>`).join("");
    document.getElementById("rcvSupplier").value = ""; document.getElementById("rcvDocNo").value = "";
    document.getElementById("rcvQty").value = "10"; document.getElementById("rcvCost").value = "";
    document.getElementById("receiveModal").classList.add("open");
  };
  const openPurchaseReturn = () => {
    if (!requireAdmin(t("btnAddPurRet"))) return;
    if (!state.receivings.length) return toast(t("msgPrNoReceiving"));
    const srcSel = document.getElementById("prSourceRcv");
    srcSel.innerHTML = state.receivings.map((rv) => {
      const p = getProd(rv.sku);
      return `<option value="${rv.id}">${rv.id} — ${rv.supplier} (${p ? p.sku : rv.sku} ×${rv.qty})</option>`;
    }).join("");
    // FINDING 03: Sync #prSku strictly to source receiving document's SKU
    const skuSel = document.getElementById("prSku");
    const firstRcv = state.receivings[0];
    const fp = firstRcv ? getProd(firstRcv.sku) : null;
    skuSel.innerHTML = firstRcv ? `<option value="${firstRcv.sku}">${firstRcv.sku} — ${fp ? fp.name : firstRcv.sku}</option>` : "";
    skuSel.value = firstRcv ? firstRcv.sku : "";
    document.getElementById("prStatus").value = "DRAFT";
    document.getElementById("prQty").value = "1";
    document.getElementById("prNote").value = "";
    document.getElementById("prLog").textContent = "";
    document.getElementById("purchaseReturnModal").classList.add("open");
  };
  const openReturn = (saleNo) => {
    const s = state.sales.find((x) => x.sale_no === saleNo); if (!s) return;
    retSaleNo = saleNo;
    document.getElementById("retTitle").textContent = `${t("btnReturn")} (${saleNo})`;
    document.getElementById("retReason").value = "";
    document.getElementById("retItemsBox").innerHTML = s.items.map((it, i) => {
      const rem = it.qty - (it.returned_qty || 0);
      return `<div class="ret-item-row"><div><strong>${it.name}</strong><div class="hint">Sisa: ${rem} • Rp ${fmt(it.price)}</div></div><input type="number" min="0" max="${rem}" value="0" data-ret-idx="${i}" ${rem <= 0 ? "disabled" : ""}/></div>`;
    }).join("");
    document.getElementById("returnModal").classList.add("open");
  };

  function bindDynamicEvents() {
    document.querySelectorAll("[data-add]").forEach((b) => { b.onclick = () => addToCart(b.dataset.add); });
    document.querySelectorAll("[data-inc]").forEach((b) => { b.onclick = () => addToCart(b.dataset.inc); });
    document.querySelectorAll("[data-dec]").forEach((b) => { b.onclick = () => { if (!guardRecovery("cartDec")) return; const it = state.cart.find((c) => c.sku === b.dataset.dec); if (!it) return; it.qty -= 1; if (it.qty <= 0) state.cart = state.cart.filter((c) => c.sku !== b.dataset.dec); saveState(); renderAll(); }; });
    document.querySelectorAll("[data-del]").forEach((b) => { b.onclick = () => { if (!guardRecovery("cartDel")) return; state.cart = state.cart.filter((c) => c.sku !== b.dataset.del); saveState(); renderAll(); }; });
    document.querySelectorAll("[data-pick-res]").forEach((b) => { b.onclick = () => { document.getElementById("resSku").value = b.dataset.pickRes; renderAll(); }; });
    document.querySelectorAll("[data-edit-prod]").forEach((b) => { b.onclick = () => openEditProduct(b.dataset.editProd); });
    document.querySelectorAll("[data-ret-sale]").forEach((b) => { b.onclick = () => openReturn(b.dataset.retSale); });
    document.querySelectorAll("[data-stockin]").forEach((b) => { b.onclick = () => {
      if (!guardRecovery("stockin")) return;
      if (!requireAdmin(t("btnStockIn"))) return;
      const p = getProd(b.dataset.stockin), q = parseInt(prompt(`+${p.name}:`, "10"), 10);
      if (!q || q <= 0) return; ensureBal(b.dataset.stockin, b.dataset.loc).physical += q;
      logAudit("Stok Masuk", p.name, "Berhasil", `+${q} ${p.unit} → ${locName(b.dataset.loc)}`); renderAll();
    }; });
    document.querySelectorAll("[data-quarantine]").forEach((b) => { b.onclick = () => {
      if (!guardRecovery("quarantine")) return;
      const p = getProd(b.dataset.quarantine), bal = getBal(b.dataset.quarantine, b.dataset.loc);
      const q = parseInt(prompt(`${p.name} → ${t("locQrn")} (max ${availBal(bal)}):`, "1"), 10);
      if (!q || q <= 0 || q > availBal(bal)) return;
      bal.physical -= q; ensureBal(b.dataset.quarantine, "QRN-A1").physical += q;
      logAudit("Pindah ke Barang Rusak", p.name, "Berhasil", `${q} ${p.unit} → ${t("locQrn")}`); renderAll();
    }; });
    document.querySelectorAll("[data-restore]").forEach((b) => { b.onclick = () => {
      if (!guardRecovery("restore")) return;
      if (!requireOwner(t("btnRestore"))) return;
      const p = getProd(b.dataset.restore), qb = getBal(b.dataset.restore, "QRN-A1"); if (!qb) return;
      const q = parseInt(prompt(`${p.name} → ${t("locPos")} (max ${qb.physical}):`, String(qb.physical)), 10);
      if (!q || q <= 0 || q > qb.physical) return;
      qb.physical -= q; if (p.bucket === "QUARANTINE") { p.bucket = "SELLABLE"; if (!p.price) p.price = 25000; }
      ensureBal(b.dataset.restore, "POS-A1").physical += q;
      if (qb.physical === 0) state.balances = state.balances.filter((x) => !(x.sku === b.dataset.restore && x.location_id === "QRN-A1"));
      logAudit("Pulihkan ke Siap Jual", p.name, "Berhasil", `${q} ${p.unit} → ${t("locPos")}`); renderAll();
    }; });
    document.querySelectorAll("[data-pay-res]").forEach((b) => { b.onclick = () => {
      if (!guardRecovery("payRes")) return;
      const r = state.reservations.find((x) => x.order_id === b.dataset.payRes && x.status === "ACTIVE"); if (!r) return;
      const p = getProd(r.sku), bal = getBal(r.sku, r.location_id);
      if (!bal || !isLocSellable(r.location_id)) return toast(t("msgQuarantineBlock"));
      bal.physical -= r.qty; bal.reserved = Math.max(0, bal.reserved - r.qty); r.status = "CONSUMED";
      const sale = { sale_no: `NOTA-${String(state.sales.length + 1).padStart(4,"0")}`, ts: new Date().toISOString(), method: "CASH", customer_name: r.customer, items: [{ sku: p.sku, name: p.name, qty: r.qty, price: p.price }], subtotal: r.total, discount: 0, total: r.total, paid: r.total, change: 0 };
      state.sales.unshift(sale); logAudit("Pelunasan Pesanan", sale.sale_no, "Berhasil", `${r.order_id} • ${r.customer}`); showReceipt(sale); renderAll();
    }; });
    document.querySelectorAll("[data-rel-res]").forEach((b) => { b.onclick = () => {
      if (!guardRecovery("relRes")) return;
      const r = state.reservations.find((x) => x.order_id === b.dataset.relRes && x.status === "ACTIVE"); if (!r) return;
      const bal = getBal(r.sku, r.location_id); if (bal) bal.reserved = Math.max(0, bal.reserved - r.qty);
      r.status = "RELEASED"; logAudit("Lepas Pesanan", r.order_id, "Berhasil", r.customer || ""); renderAll();
    }; });
    document.querySelectorAll("[data-copy-res]").forEach((b) => { b.onclick = () => {
      const r = state.reservations.find((x) => x.order_id === b.dataset.copyRes);
      const txt = `${r.order_id} | ${r.customer} | ${r.phone} | ${r.batch_note || ""}`;
      navigator.clipboard?.writeText(txt).then(() => toast(txt)).catch(() => toast(txt));
    }; });
    document.querySelectorAll("[data-detail-res]").forEach((b) => { b.onclick = () => {
      const r = state.reservations.find((x) => x.order_id === b.dataset.detailRes);
      if (!r) return;
      const p = getProd(r.sku);
      const isDone = r.status === "CONSUMED";
      const isRel = r.status === "RELEASED";
      const summaryHtml = renderSummaryBox([
        { label: t("colCustomer"), value: r.customer || "—" },
        { label: t("colPhone"), value: r.phone || "—" },
        { label: t("colProdName"), value: `${p ? p.name : r.sku} ×${r.qty}` },
        { label: t("colArea"), value: locName(r.location_id), note: t("mockLocNote") },
        { label: t("colStatus"), value: `<span class="badge reserved">${escapeHtml(labelRes(r.status))}</span>`, rawHtml: true },
        { label: t("colTotal"), value: `Rp ${fmt(r.total)}`, variant: "total" }
      ]);
      const tlHtml = renderTimeline([
        { state: "done", title: t("tlCreated"), desc: r.order_id },
        { state: "done", title: t("tlSingleLoc"), desc: locName(r.location_id) },
        { state: isDone ? "done" : (isRel ? "warn" : "active"), title: t("tlPayment"), desc: isDone ? t("tlDoneNote") : (isRel ? t("tlReleasedNote") : t("tlPendingNote")) },
        { state: state.reconciliations.some((x) => x.order_id === r.order_id) ? "warn" : "", title: t("tlLate"), desc: "DEC-03" }
      ]);
      const metaLines = [
        r.batch_note ? `Batch: <strong>${escapeHtml(r.batch_note)}</strong>` : "",
        r.due_at ? `${escapeHtml(t("lblDueShort"))}: ${escapeHtml(String(r.due_at).replace("T", " "))}` : ""
      ].filter(Boolean).join("<br/>");
      openContextDrawer(`${r.order_id} — ${r.customer || ""}`, `
        ${summaryHtml}
        ${metaLines ? `<p style="font-size:12px;margin:4px 0;">${metaLines}</p>` : ""}
        ${tlHtml}
        <div class="sim-security-note">${escapeHtml(t("noteResDecRules"))} ${escapeHtml(t("mockLocNote"))}</div>
      `);
    }; });
    document.querySelectorAll("[data-rec-refund]").forEach((b) => { b.onclick = () => {
      if (!guardRecovery("recRefund")) return;
      const rc = state.reconciliations.find((x) => x.id === b.dataset.recRefund); rc.flag = "DONE";
      logAudit("Refund", rc.order_id, "Berhasil", "Stok tidak berubah."); renderAll();
    }; });
    document.querySelectorAll("[data-rec-manual]").forEach((b) => { b.onclick = () => {
      if (!guardRecovery("recManual")) return;
      const rc = state.reconciliations.find((x) => x.id === b.dataset.recManual), bal = getBal(rc.sku, "GUD-A1"), p = getProd(rc.sku);
      if (!bal || availBal(bal) < rc.qty) return toast("Stok kurang.");
      bal.physical -= rc.qty; rc.flag = "DONE";
      state.sales.unshift({ sale_no: `NOTA-${String(state.sales.length + 1).padStart(4,"0")}`, ts: new Date().toISOString(), method: "TRANSFER", customer_name: t("walkIn"), items: [{ sku: p.sku, name: p.name, qty: rc.qty, price: p.price }], subtotal: rc.amount, discount: 0, total: rc.amount, paid: rc.amount, change: 0 });
      logAudit("Verifikasi Manual", rc.order_id, "Berhasil", "Stok dicek & dicatat."); renderAll();
    }; });
  }

  // POS Popup Window Launcher (opens index.html?mode=pos with graceful fallback)
  function openPosWindow() {
    if (IS_POS_POPUP) {
      goTab("pos-checkout");
      return;
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("mode", "pos");
      const win = window.open(url.toString(), "nexora_pos_window", "popup=yes,width=1360,height=860,resizable=yes,scrollbars=yes");
      if (win && !win.closed) {
        try { win.focus(); } catch (_) {}
        return;
      }
    } catch (_) {}
    toast(t("msgPosPopupFallback"));
    setWorkspace("POS", "pos-checkout");
  }

  // Static bindings
  document.getElementById("wsBtnMgmt").onclick = () => setWorkspace("MGMT", "dashboard");
  document.getElementById("wsBtnPos").onclick = () => openPosWindow();
  document.getElementById("btnQuickPos").onclick = () => openPosWindow();
  document.getElementById("btnQaPos")?.addEventListener("click", () => openPosWindow());
  document.getElementById("btnQaAddProd")?.addEventListener("click", () => { goTab("inventory"); openAddProduct(); });
  document.getElementById("btnQaReceive")?.addEventListener("click", () => { goTab("purchasing"); openReceive(); });
  document.getElementById("btnPosBackMgmt")?.addEventListener("click", () => {
    if (IS_POS_POPUP && window.opener && !window.opener.closed) {
      try { window.opener.focus(); window.close(); return; } catch (_) {}
    }
    document.body.classList.remove("pos-popup-mode");
    setWorkspace("MGMT", "dashboard");
  });
  document.querySelectorAll("#posPayPills .pay-pill").forEach((b) => {
    b.addEventListener("click", () => {
      const sel = document.getElementById("posMethod");
      if (!sel) return;
      sel.value = b.dataset.payMethod;
      document.querySelectorAll("#posPayPills .pay-pill").forEach((x) => x.classList.toggle("active", x === b));
    });
  });
  document.getElementById("posMethod")?.addEventListener("change", (e) => {
    document.querySelectorAll("#posPayPills .pay-pill").forEach((x) => x.classList.toggle("active", x.dataset.payMethod === e.target.value));
  });
  document.getElementById("btnDashToHistory").onclick = () => goTab("pos-history");

  // P1.2 & P1.3: In-tab presentation view switches (session only — zero localStorage write, zero cart loss)
  document.querySelectorAll("[data-dash-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sessionDashView = btn.dataset.dashView === "exec" ? "exec" : "ops";
      renderAll();
    });
  });
  document.getElementById("execPeriod")?.addEventListener("change", (e) => {
    sessionExecPeriod = e.target.value || "7d";
    renderAll();
  });
  document.querySelectorAll("[data-pos-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sessionPosView = btn.dataset.posView === "compact" ? "compact" : "standard";
      renderAll();
    });
  });

  // Cross-window live sync between Management & POS popup windows (respects RECOVERY_REQUIRED)
  window.addEventListener("storage", (e) => {
    if (e.key === POS_LEASE_KEY) { checkPosSoftLease(); return; }
    if (e.key !== STORAGE_KEY) return;
    const prevWs = state.workspace;
    const prevTab = state.activeTab;
    state = loadState();
    if (IS_POS_POPUP) {
      state.workspace = "POS";
      state.activeTab = String(prevTab || "").startsWith("pos-") ? prevTab : "pos-checkout";
    } else if (storageStatus === "NORMAL") {
      state.workspace = prevWs;
      state.activeTab = prevTab;
    }
    applyRolePermissions();
    renderAll();
  });
  window.addEventListener("focus", () => { refreshFromStorageIfExternal(); checkPosSoftLease(); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") { refreshFromStorageIfExternal(); checkPosSoftLease(); }
  });
  if (IS_POS_POPUP) {
    checkPosSoftLease();
    setInterval(checkPosSoftLease, 5000);
    window.addEventListener("beforeunload", () => {
      try {
        const cur = JSON.parse(localStorage.getItem(POS_LEASE_KEY) || "null");
        if (cur && cur.tabId === TAB_ID) localStorage.removeItem(POS_LEASE_KEY);
      } catch (_) {}
    });
  }
  document.getElementById("langId").onclick = () => { state.lang = "id"; saveState(); renderAll(); };
  document.getElementById("langEn").onclick = () => { state.lang = "en"; saveState(); renderAll(); };
  document.getElementById("roleSelect").onchange = (e) => {
    if (!guardRecovery("roleChange")) { e.target.value = state.activeRole; return; }
    const nextRole = e.target.value;
    if (!ROLE_ALLOWED_TABS[nextRole]) return;
    state.activeRole = nextRole;
    logAudit("Ganti Peran", labelRole(state.activeRole), "Berhasil", "");
    saveState();
    applyRolePermissions();
    renderAll();
  };
  document.querySelectorAll(".nav-btn[data-tab]").forEach((b) => { b.onclick = () => goTab(b.dataset.tab); });
  document.getElementById("sideBtnPos")?.addEventListener("click", () => openPosWindow());
  document.querySelectorAll(".nav-group-toggle").forEach((tog) => {
    tog.addEventListener("click", () => {
      const grp = tog.closest(".nav-group");
      const sub = grp?.querySelector(".nav-sub");
      if (!grp || !sub) return;
      const willOpen = !grp.classList.contains("open");
      grp.classList.toggle("open", willOpen);
      sub.hidden = !willOpen;
      tog.setAttribute("aria-expanded", String(willOpen));
    });
  });
  document.querySelectorAll("[data-go]").forEach((b) => {
    b.onclick = () => {
      goTab(b.dataset.go);
      const jumpId = b.dataset.jumpTarget;
      if (jumpId) {
        setTimeout(() => {
          const el = document.getElementById(jumpId);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            el.classList.add("card-focus-pulse");
            setTimeout(() => el.classList.remove("card-focus-pulse"), 1800);
          }
        }, 60);
      } else if (b.dataset.tab === "purchasing") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
  });

  ["invSearch","invStatus","invLoc","resSearch","resLoc","auditFilter","posSearch","posFilter"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.addEventListener(el.tagName === "SELECT" ? "change" : "input", renderAll);
  });
  document.getElementById("posSearch").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const q = e.target.value.trim().toLowerCase();
      const match = state.products.find((p) => p.sku.toLowerCase() === q || p.name.toLowerCase() === q);
      if (match) { addToCart(match.sku); e.target.value = ""; renderAll(); }
    }
  });
  // R-CP1-02: Partial POS totals update (no full renderAll, no selectionStart/End access)
  function updatePosTotalsPartial() {
    const subEl = document.getElementById("cartSubtotal");
    const discEl = document.getElementById("cartDiscount");
    const totEl = document.getElementById("cartGrandTotal");
    if (subEl) subEl.textContent = "Rp " + fmt(cartSubtotal());
    if (discEl) discEl.textContent = "Rp " + fmt(cartDiscount());
    if (totEl) totEl.textContent = "Rp " + fmt(cartTotal());
    updateChangeDisplay();
  }
  ["posDiscType","posDiscVal","posCashIn"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener(el.tagName === "SELECT" ? "change" : "input", updatePosTotalsPartial);
  });

  document.getElementById("btnClearCart").onclick = () => { if (!guardRecovery("clearCart")) return; state.cart = []; document.getElementById("posCashIn").value = ""; toast(t("msgCartCleared")); saveState(); renderAll(); };
  document.getElementById("btnCheckout").onclick = () => {
    if (!guardRecovery("checkout")) return;
    if (!state.cart.length) return (document.getElementById("posLog").textContent = t("msgEmptyCart"));
    const sub = cartSubtotal(), disc = cartDiscount(), tot = cartTotal(), paid = Number(document.getElementById("posCashIn").value || 0);
    if (paid < tot) return (document.getElementById("posLog").textContent = t("msgNeedFullPay"));
    for (const i of state.cart) { const b = getBal(i.sku, "POS-A1"); if (!b || availBal(b) < i.qty) return toast("Stok Rak Kasir kurang."); }
    for (const i of state.cart) getBal(i.sku, "POS-A1").physical -= i.qty;
    const custId = document.getElementById("posCustomer").value;
    const cust = state.customers.find((c) => c.id === custId);
    const sale = { sale_no: `NOTA-${String(state.sales.length + 1).padStart(4,"0")}`, ts: new Date().toISOString(), method: document.getElementById("posMethod").value, customer_name: cust ? cust.name : t("walkIn"), items: state.cart.map((c) => ({ ...c })), subtotal: sub, discount: disc, total: tot, paid, change: paid - tot };
    state.sales.unshift(sale); state.cart = []; document.getElementById("posCashIn").value = ""; document.getElementById("posDiscVal").value = "0";
    logAudit("Penjualan Selesai", sale.sale_no, "Berhasil", `${labelMethod(sale.method)} • Rp ${fmt(tot)}`); showReceipt(sale); renderAll();
  };

  document.getElementById("resQtyDec").onclick = () => { const el = document.getElementById("resQty"); el.value = Math.max(1, (parseInt(el.value,10)||1) - 1); };
  document.getElementById("resQtyInc").onclick = () => { const el = document.getElementById("resQty"); el.value = (parseInt(el.value,10)||0) + 1; };
  document.getElementById("btnCreateRes").onclick = () => {
    if (!guardRecovery("createRes")) return;
    const cust = document.getElementById("resCustomer").value.trim(), phone = document.getElementById("resPhone").value.trim();
    const locId = document.getElementById("resLoc").value, sku = document.getElementById("resSku").value, qty = parseInt(document.getElementById("resQty").value, 10) || 0;
    const p = getProd(sku);
    if (!cust || !phone) return (document.getElementById("resLog").textContent = "Nama & Telepon wajib.");
    if (!isLocSellable(locId) || p.bucket === "QUARANTINE") return (document.getElementById("resLog").textContent = t("msgQuarantineBlock"));
    const b = getBal(sku, locId);
    if (!b || availBal(b) < qty) return (document.getElementById("resLog").textContent = "Stok tidak mencukupi.");
    b.reserved += qty;
    const oid = `PSN-${String(state.reservations.length + 1).padStart(4,"0")}`;
    state.reservations.unshift({ order_id: oid, customer: cust, phone, batch_note: document.getElementById("resBatchNote").value.trim(), due_at: document.getElementById("resDueAt").value, sku, location_id: locId, qty, total: p.price * qty, status: "ACTIVE" });
    logAudit("Pesanan Ditahan", oid, "Berhasil", `${cust} • ${qty} ${p.name}`);
    ["resCustomer","resPhone","resBatchNote","resDueAt"].forEach((id) => { document.getElementById(id).value = ""; });
    toast(`${oid} disimpan.`); renderAll();
  };

  function updateTrStockPreview() {
    const box = document.getElementById("trStockPreview");
    if (!box) return;
    const sku = document.getElementById("trSku")?.value;
    const fromId = document.getElementById("trFrom")?.value;
    const toId = document.getElementById("trTo")?.value;
    const qty = Math.max(0, parseInt(document.getElementById("trQty")?.value, 10) || 0);
    const p = getProd(sku);
    if (!p) { box.innerHTML = ""; return; }
    const bFrom = getBal(sku, fromId) || { physical: 0, reserved: 0 };
    const bTo = getBal(sku, toId) || { physical: 0, reserved: 0 };
    const avFrom = availBal({ ...bFrom, sku, location_id: fromId });
    const avTo = availBal({ ...bTo, sku, location_id: toId });
    const short = fromId !== toId && isLocSellable(fromId) && qty > avFrom;
    box.innerHTML = renderSummaryBox([
      {
        label: `${t("lblFromArea")}: ${locName(fromId)}`,
        value: `${t("colPhysical")}: ${bFrom.physical} • ${t("colReserved")}: ${bFrom.reserved} • ${t("lblReadyShort")}: ${avFrom} ${p.unit || ""}`,
        variant: short ? "short" : ""
      },
      {
        label: `${t("lblToArea")}: ${locName(toId)}`,
        value: `${t("colPhysical")}: ${bTo.physical} • ${t("colReserved")}: ${bTo.reserved} • ${t("lblReadyShort")}: ${avTo} ${p.unit || ""}`
      }
    ]);
    const histBody = document.getElementById("trHistoryBody");
    if (histBody) {
      const trLogs = state.audit.filter((a) => /pindah stok|pemisahan|pemulihan barang/i.test(a.action || "")).slice(0, 30);
      histBody.innerHTML = trLogs.length
        ? trLogs.map((a) => {
            const pr = getProd(a.target);
            const label = pr ? `${pr.sku} — ${pr.name}` : a.target;
            const cls = a.result === "Berhasil" ? "posted" : "quarantine";
            const resTxt = a.result === "Berhasil" ? t("resSuccess") : t("resDenied");
            return `<tr><td>${escapeHtml((a.ts || "").replace("T", " ").slice(0, 19))}</td><td><strong>${escapeHtml(label)}</strong></td><td>${escapeHtml(a.note || "—")}</td><td><span class="badge ${cls}">${resTxt}</span></td></tr>`;
          }).join("")
        : `<tr><td colspan="4" style="color:var(--muted)">—</td></tr>`;
    }
  }
  document.getElementById("trSku")?.addEventListener("change", () => {
    const qtyEl = document.getElementById("trQty");
    if (qtyEl) qtyEl.value = "0";
    updateTrStockPreview();
  });
  ["trFrom", "trTo", "trQty"].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", updateTrStockPreview);
    document.getElementById(id)?.addEventListener("input", updateTrStockPreview);
  });

  document.getElementById("btnTransfer").onclick = () => {
    if (!guardRecovery("transfer")) return;
    if (!requireAdmin(t("btnRunTransfer"))) return;
    const sku = document.getElementById("trSku").value, from = document.getElementById("trFrom").value, to = document.getElementById("trTo").value, qty = parseInt(document.getElementById("trQty").value, 10) || 0;
    if (from === to) return toast("Area asal & tujuan harus berbeda.");
    if (from === "QRN-A1" && isLocSellable(to)) return toast(t("msgQuarantineBlock"));
    const sb = getBal(sku, from);
    if (!sb || (from === "QRN-A1" ? sb.physical : availBal(sb)) < qty) return toast("Stok tidak mencukupi.");
    sb.physical -= qty; ensureBal(sku, to).physical += qty;
    logAudit("Pindah Stok", sku, "Berhasil", `${qty} ${getProd(sku)?.unit || ""} • ${locName(from)} → ${locName(to)}`);
    const qtyEl = document.getElementById("trQty");
    if (qtyEl) qtyEl.value = "0";
    toast("OK"); renderAll();
  };

  document.getElementById("btnAddProduct").onclick = openAddProduct;
  document.getElementById("btnReceiveGoods").onclick = openReceive;
  document.getElementById("btnPurReceive").onclick = openReceive;
  document.getElementById("btnOpenPurchaseReturn")?.addEventListener("click", openPurchaseReturn);
  document.getElementById("btnPrCancel")?.addEventListener("click", () => document.getElementById("purchaseReturnModal").classList.remove("open"));
  document.getElementById("prSourceRcv")?.addEventListener("change", (e) => {
    const rcv = state.receivings.find((rv) => rv.id === e.target.value);
    const skuSel = document.getElementById("prSku");
    if (rcv && skuSel) {
      const p = getProd(rcv.sku);
      skuSel.innerHTML = `<option value="${rcv.sku}">${rcv.sku} — ${p ? p.name : rcv.sku}</option>`;
      skuSel.value = rcv.sku;
    }
  });
  document.getElementById("btnPrSave")?.addEventListener("click", () => {
    if (!guardRecovery("purchaseReturn")) return;
    if (!requireAdmin(t("btnAddPurRet"))) return;
    const sourceReceivingId = document.getElementById("prSourceRcv").value;
    const rcv = state.receivings.find((rv) => rv.id === sourceReceivingId);
    if (!rcv) return (document.getElementById("prLog").textContent = t("msgPrInvalidRcv"));
    const sku = document.getElementById("prSku").value;
    const prod = getProd(sku);
    if (!prod) return (document.getElementById("prLog").textContent = t("msgPrInvalidSku"));
    // FINDING 03: Strict SKU match against source receiving document
    if (sku !== rcv.sku) return (document.getElementById("prLog").textContent = t("msgPrSkuMismatch"));
    const qty = Number(document.getElementById("prQty").value);
    if (!Number.isFinite(qty) || qty <= 0) return (document.getElementById("prLog").textContent = t("msgPrInvalidQty"));
    // FINDING 03: Enforce qty <= remaining eligible quantity on source receiving document
    const alreadyReturned = state.purchaseReturns
      .filter((pr) => pr.sourceReceivingId === sourceReceivingId)
      .reduce((sum, pr) => sum + (pr.items || []).reduce((s, it) => s + Number(it.qty || 0), 0), 0);
    const remainingQty = Math.max(0, Number(rcv.qty || 0) - alreadyReturned);
    if (qty > remainingQty) return (document.getElementById("prLog").textContent = `${t("msgPrQtyExceeds")} (max: ${remainingQty})`);
    const statusRaw = document.getElementById("prStatus").value;
    const status = statusRaw === "RECORDED" ? "RECORDED" : "DRAFT";
    const note = document.getElementById("prNote").value.trim();
    const prId = `PRT-${String(state.purchaseReturns.length + 1).padStart(4, "0")}`;
    const auditRef = `AUD-${prId}`;
    const timestamp = new Date().toISOString();
    // CP-03 R8/R9/R10: NO automatic change to stock, Finance, COGS, or Inventory Valuation
    state.purchaseReturns.unshift({
      id: prId,
      sourceReceivingId,
      status,
      decisionStatus: "PENDING_OWNER_DECISION",
      items: [{ sku: prod.sku, name: prod.name, qty, unit: prod.unit }],
      note,
      actor: state.activeRole,
      timestamp,
      auditRef
    });
    logAudit("Referensi Retur Pembelian", `${prId} (${sourceReceivingId})`, "Berhasil", `${auditRef} • ${status} • ${prod.sku} ×${qty} • PENDING_OWNER_DECISION • Tanpa dampak stok/Keuangan/HPP`);
    document.getElementById("purchaseReturnModal").classList.remove("open");
    toast(t("msgPrSaved"));
    renderAll();
  });
  document.getElementById("btnRecNewProd").onclick = () => { document.getElementById("receiveModal").classList.remove("open"); openAddProduct(); };
  document.getElementById("btnPmCancel").onclick = () => document.getElementById("productModal").classList.remove("open");
  document.getElementById("btnRcvCancel").onclick = () => document.getElementById("receiveModal").classList.remove("open");
  document.getElementById("btnRetCancel").onclick = () => document.getElementById("returnModal").classList.remove("open");
  document.getElementById("btnCloseReceipt").onclick = () => document.getElementById("receiptModal").classList.remove("open");
  document.getElementById("btnPrintReceipt").onclick = () => window.print();
  document.getElementById("btnRemoveImg").onclick = () => { pmTempImg = null; document.getElementById("pmFile").value = ""; renderPmPreview(); };
  document.getElementById("pmFile").onchange = (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 200; let w = img.width, h = img.height;
        if (w > max || h > max) { if (w >= h) { h = Math.round(h * max / w); w = max; } else { w = Math.round(w * max / h); h = max; } }
        const c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d").drawImage(img, 0, 0, w, h);
        pmTempImg = c.toDataURL("image/jpeg", 0.78); renderPmPreview();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };
  document.getElementById("btnPmSave").onclick = () => {
    if (!guardRecovery("productSave")) return;
    const sku = document.getElementById("pmSku").value.trim().toUpperCase(), name = document.getElementById("pmName").value.trim(), unit = document.getElementById("pmUnit").value.trim(), category = document.getElementById("pmCategory")?.value || "OTHER", price = Number(document.getElementById("pmPrice").value || 0), brand = document.getElementById("pmBrand").value.trim(), bucket = document.getElementById("pmBucket").value;
    if (!sku || !name || !unit) return (document.getElementById("pmLog").textContent = "Lengkapi data wajib.");
    if (pmMode === "ADD") {
      if (state.products.some((x) => x.sku === sku)) return (document.getElementById("pmLog").textContent = "Kode sudah dipakai.");
      state.products.push({ sku, name, brand, unit, category, bucket, price, cost_price: 0, image: pmTempImg });
      state.balances.push({ sku, location_id: "POS-A1", physical: Math.max(0, parseInt(document.getElementById("pmQtyPos").value,10)||0), reserved: 0 });
      state.balances.push({ sku, location_id: "GUD-A1", physical: Math.max(0, parseInt(document.getElementById("pmQtyGud").value,10)||0), reserved: 0 });
      logAudit("Tambah Barang", sku, "Berhasil", name);
    } else {
      const p = getProd(pmEditSku); p.name = name; p.brand = brand; p.unit = unit; p.category = category; p.price = price; if (p.bucket !== "QUARANTINE") p.bucket = bucket; p.image = pmTempImg;
      logAudit("Ubah Barang", p.sku, "Berhasil", name);
    }
    saveState(); document.getElementById("productModal").classList.remove("open"); renderAll(); if (typeof renderMasterData === "function") renderMasterData();
  };
  document.getElementById("btnRcvSave").onclick = () => {
    if (!guardRecovery("receivingSave")) return;
    const sku = document.getElementById("rcvSku").value, locId = document.getElementById("rcvLoc").value, sup = document.getElementById("rcvSupplier").value.trim(), doc = document.getElementById("rcvDocNo").value.trim(), qty = parseInt(document.getElementById("rcvQty").value,10)||0, cost = Number(document.getElementById("rcvCost").value||0);
    if (!sup || qty <= 0) return (document.getElementById("rcvLog").textContent = "Pemasok & jumlah wajib.");
    ensureBal(sku, locId).physical += qty; getProd(sku).cost_price = cost;
    const rcvId = nextReceivingId(state.receivings);
    state.receivings.unshift({ id: rcvId, ts: new Date().toISOString(), sku, locId, supplier: sup, docNo: doc, qty, cost });
    logAudit("Barang Masuk", `${rcvId} (${sku})`, "Berhasil", `+${qty} dari ${sup}`); document.getElementById("receiveModal").classList.remove("open"); renderAll();
  };
  document.getElementById("btnRetSave").onclick = () => {
    if (!guardRecovery("salesReturn")) return;
    const s = state.sales.find((x) => x.sale_no === retSaleNo), reason = document.getElementById("retReason").value.trim(), cond = document.getElementById("retCondition").value, method = document.getElementById("retMethod").value;
    if (!s || !reason) return (document.getElementById("retLog").textContent = "Alasan wajib diisi.");
    let amt = 0; const items = [];
    document.querySelectorAll("[data-ret-idx]").forEach((inp) => {
      const it = s.items[Number(inp.dataset.retIdx)], q = parseInt(inp.value,10)||0, rem = it.qty - (it.returned_qty||0);
      if (q > 0 && q <= rem) { it.returned_qty = (it.returned_qty||0) + q; amt += q * it.price; ensureBal(it.sku, cond === "GOOD" ? "POS-A1" : "QRN-A1").physical += q; items.push(`${it.name} ×${q}`); }
    });
    if (!items.length) return; s.returned_total = (s.returned_total||0) + amt;
    state.returns.unshift({ ts: new Date().toISOString(), sale_no: s.sale_no, amount: amt, method, reason });
    logAudit("Retur Penjualan", s.sale_no, "Berhasil", `${items.join(", ")} • Rp ${fmt(amt)}`); document.getElementById("returnModal").classList.remove("open"); renderAll();
  };
  document.getElementById("btnAddCustomer").onclick = () => {
    if (!guardRecovery("addCustomer")) return;
    const name = document.getElementById("custName").value.trim(), phone = document.getElementById("custPhone").value.trim();
    if (!name || !phone) return toast("Nama & Telepon wajib.");
    state.customers.push({ id: `CUST-${Date.now()}`, name, phone, note: document.getElementById("custNote").value.trim() });
    ["custName","custPhone","custNote"].forEach((i) => { document.getElementById(i).value = ""; });
    logAudit("Tambah Pelanggan", name, "Berhasil", phone); renderAll();
  };
  document.getElementById("btnAddExpense").onclick = () => {
    if (!guardRecovery("addExpense")) return;
    const title = document.getElementById("expTitle").value.trim(), amount = Number(document.getElementById("expAmount").value||0);
    if (!title || amount <= 0) return toast("Lengkapi biaya.");
    state.expenses.unshift({ ts: new Date().toISOString(), title, amount });
    ["expTitle","expAmount"].forEach((i) => { document.getElementById(i).value = ""; });
    logAudit("Biaya Operasional", title, "Berhasil", `Rp ${fmt(amount)}`); renderAll();
  };
  document.getElementById("btnAddAsset").onclick = () => {
    if (!guardRecovery("addAsset")) return;
    const name = document.getElementById("assetName").value.trim(), cond = document.getElementById("assetCond").value, value = Number(document.getElementById("assetVal").value||0);
    if (!name) return toast("Nama aset wajib.");
    state.assets.push({ name, cond, value });
    ["assetName","assetVal"].forEach((i) => { document.getElementById(i).value = ""; });
    logAudit("Tambah Aset", name, "Berhasil", `Rp ${fmt(value)}`); renderAll();
  };
  document.getElementById("btnSimLate").onclick = () => {
    if (!guardRecovery("simLate")) return;
    const p = state.products[0], oid = `TLM-${String(state.reconciliations.length + 1).padStart(3,"0")}`;
    state.reconciliations.unshift({ id: `REC-${Date.now()}`, order_id: oid, sku: p.sku, qty: 2, amount: p.price * 2, flag: "PERLU_DIPERIKSA" });
    logAudit("Pembayaran Terlambat", oid, "Berhasil", "Stok tidak dipotong otomatis."); renderAll();
  };
  document.getElementById("shiftOpening").oninput = (e) => { if (!guardRecovery("shiftOpening")) return; state.shiftOpening = Math.max(0, Number(e.target.value||0)); saveState(); renderAll(); };
  document.getElementById("shiftCounted").oninput = () => {
    const cs = state.sales.filter((s) => s.method === "CASH").reduce((s,x)=>s+x.total,0), cr = state.returns.filter((r)=>r.method==="CASH").reduce((s,x)=>s+x.amount,0);
    updateShiftDiff(Number(state.shiftOpening||0) + cs - cr);
  };
  document.getElementById("btnCloseShift").onclick = () => {
    if (!guardRecovery("closeShift")) return;
    if (!requireOwner(t("btnCloseShift"))) return;
    const raw = document.getElementById("shiftCounted").value; if (raw === "") return toast("Isi uang fisik.");
    const cs = state.sales.filter((s) => s.method === "CASH").reduce((s,x)=>s+x.total,0), cr = state.returns.filter((r)=>r.method==="CASH").reduce((s,x)=>s+x.amount,0);
    const exp = Number(state.shiftOpening||0) + cs - cr, cnt = Number(raw), d = cnt - exp;
    state.shifts.unshift({ ts: new Date().toISOString(), role: labelRole(state.activeRole), expected: exp, counted: cnt, diffLabel: d === 0 ? "Rp 0" : (d > 0 ? `+Rp ${fmt(d)}` : `-Rp ${fmt(Math.abs(d))}`) });
    logAudit("Tutup Kasir", "Shift", "Berhasil", `Selisih Rp ${fmt(d)}`); document.getElementById("shiftCounted").value = ""; renderAll();
  };
  const doReset = () => {
    if (!requireOwner(t("btnReset"))) return;
    if (!confirm("Atur ulang data simulasi ke kondisi awal?")) return;
    if (storageStatus === "RECOVERY_REQUIRED") {
      const ok = attemptStorageRecovery(defaultState(), "Reset eksplisit oleh Pemilik dari mode RECOVERY_REQUIRED.");
      toast(ok ? t("msgRecoveryOk") : t("msgRecoveryFail"));
      renderAll();
      return;
    }
    const fresh = defaultState();
    fresh.audit.unshift({ ts: new Date().toISOString(), action: "Atur Ulang Data", target: STORAGE_KEY, result: "Berhasil", note: "Reset manual dikonfirmasi oleh Pemilik." });
    state = fresh;
    saveState();
    renderAll();
  };
  document.getElementById("btnReset").onclick = doReset;
  document.getElementById("btnReset2").onclick = doReset;

  // Export / Import Mock Data JSON (for easy multi-PC handover while offline)
  document.getElementById("btnExportJson")?.addEventListener("click", () => {
    const raw = JSON.stringify(state, null, 2);
    const blob = new Blob([raw], { type: "application/json;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `nexora_mock_backup_${localDateKey(new Date())}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(t("btnExportJson"));
  });
  document.getElementById("btnImportJson")?.addEventListener("click", () => {
    document.getElementById("importJsonFile")?.click();
  });
  document.getElementById("importJsonFile")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!confirm(state.lang === "en" ? "Import this JSON backup and replace current local mock data?" : "Impor file JSON ini dan ganti data simulasi lokal saat ini?")) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        if (!validateStatePayload(parsed)) {
          toast(state.lang === "en" ? "Invalid NEXORA JSON backup." : "Format file JSON NEXORA tidak valid.");
          return;
        }
        const ok = attemptStorageRecovery(parsed, `Impor JSON manual (${file.name})`);
        if (ok) {
          syncCategoryAndUnitSelects();
          applyRolePermissions();
          renderAll();
          renderMasterData();
          toast(state.lang === "en" ? "Mock data imported successfully." : "Data simulasi berhasil diimpor.");
        } else {
          toast(t("msgRecoveryFail"));
        }
      } catch (_) {
        toast(state.lang === "en" ? "Failed to read JSON file." : "Gagal membaca file JSON.");
      }
    };
    reader.readAsText(file);
  });

  // ==================== CP-02 RESPONSIVE SHELL & OVERLAYS ====================
  let lastFocusedTrigger = null;
  const setAriaExpanded = (id, expanded) => { const el = document.getElementById(id); if (el) el.setAttribute("aria-expanded", String(Boolean(expanded))); };
  const restoreFocus = () => {
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      try { lastFocusedTrigger.focus(); } catch (_) {}
      lastFocusedTrigger = null;
    }
  };

  // Module registry for Launcher & Command Palette (respects role allowed tabs)
  const getModuleCatalog = () => {
    const allowed = ROLE_ALLOWED_TABS[state.activeRole] || ROLE_ALLOWED_TABS.OWNER;
    const all = [
      { tab: "dashboard", labelKey: "navDashboard", groupKey: "wsMgmtTitle" },
      { tab: "inventory", labelKey: "navInventory", groupKey: "wsMgmtTitle" },
      { tab: "reservations", labelKey: "navReservations", groupKey: "wsMgmtTitle" },
      { tab: "reconcile", labelKey: "navReconcile", groupKey: "wsMgmtTitle" },
      { tab: "purchasing", labelKey: "navPurchasing", groupKey: "wsMgmtTitle" },
      { tab: "customers", labelKey: "navCustomers", groupKey: "wsMgmtTitle" },
      { tab: "finance", labelKey: "navFinance", groupKey: "wsMgmtTitle" },
      { tab: "assets", labelKey: "navAssets", groupKey: "wsMgmtTitle" },
      { tab: "reports", labelKey: "navReports", groupKey: "wsMgmtTitle" },
      { tab: "settings", labelKey: "navSettings", groupKey: "wsMgmtTitle" },
      { tab: "pos-checkout", labelKey: "navPosCheckout", groupKey: "wsPosTitle" },
      { tab: "pos-shift", labelKey: "navPosShift", groupKey: "wsPosTitle" },
      { tab: "pos-history", labelKey: "navPosHistory", groupKey: "wsPosTitle" }
    ];
    return all.filter((m) => allowed.includes(m.tab));
  };

  // Tablet Navigation Drawer
  function openSidebarDrawer() {
    lastFocusedTrigger = document.activeElement;
    document.getElementById("appSidebar")?.classList.add("drawer-open");
    document.getElementById("sidebarBackdrop")?.classList.add("open");
    setAriaExpanded("btnMenuDrawer", true);
    document.querySelector("#appSidebar .nav-btn")?.focus();
  }
  function closeSidebarDrawer() {
    const sb = document.getElementById("appSidebar");
    if (!sb || !sb.classList.contains("drawer-open")) return;
    sb.classList.remove("drawer-open");
    document.getElementById("sidebarBackdrop")?.classList.remove("open");
    setAriaExpanded("btnMenuDrawer", false);
    restoreFocus();
  }
  document.getElementById("btnMenuDrawer")?.addEventListener("click", () => {
    const open = document.getElementById("appSidebar")?.classList.contains("drawer-open");
    if (open) closeSidebarDrawer(); else openSidebarDrawer();
  });
  document.getElementById("sidebarBackdrop")?.addEventListener("click", closeSidebarDrawer);

  // Mobile Bottom Nav + Searchable Module Launcher
  document.querySelectorAll(".m-nav-btn[data-mobile-go]").forEach((btn) => {
    btn.addEventListener("click", () => goTab(btn.dataset.mobileGo));
  });
  function renderLauncherList(q) {
    const query = (q || "").toLowerCase();
    const list = getModuleCatalog().filter((m) => t(m.labelKey).toLowerCase().includes(query) || t(m.groupKey).toLowerCase().includes(query));
    const grid = document.getElementById("launcherGrid");
    if (!grid) return;
    grid.innerHTML = list.map((m) => `<button type="button" class="launcher-item" data-launch-tab="${m.tab}">${t(m.labelKey)}<span>${t(m.groupKey)}</span></button>`).join("");
    grid.querySelectorAll("[data-launch-tab]").forEach((btn) => {
      btn.onclick = () => { closeModuleLauncher(); goTab(btn.dataset.launchTab); };
    });
  }
  function openModuleLauncher() {
    lastFocusedTrigger = document.activeElement;
    document.getElementById("moduleLauncher")?.classList.add("open");
    setAriaExpanded("btnOpenLauncher", true);
    const s = document.getElementById("launcherSearch");
    if (s) { s.value = ""; renderLauncherList(""); s.focus(); }
  }
  function closeModuleLauncher() {
    const el = document.getElementById("moduleLauncher");
    if (!el || !el.classList.contains("open")) return;
    el.classList.remove("open");
    setAriaExpanded("btnOpenLauncher", false);
    restoreFocus();
  }
  document.getElementById("btnOpenLauncher")?.addEventListener("click", openModuleLauncher);
  document.getElementById("btnCloseLauncher")?.addEventListener("click", closeModuleLauncher);
  document.getElementById("launcherSearch")?.addEventListener("input", (e) => renderLauncherList(e.target.value));
  document.getElementById("moduleLauncher")?.addEventListener("click", (e) => { if (e.target.id === "moduleLauncher") closeModuleLauncher(); });

  // Phase 2: Notification Panel (Visual 24) + Grouped Command Launcher (Visual 07)
  let notifCatFilter = "ALL";
  let notifMarkReadCount = 0;
  let cmdRecentSearches = [];
  let cmdTabFilter = "ALL";

  function buildNotificationItems() {
    const items = [];
    if (storageStatus === "RECOVERY_REQUIRED") {
      items.push({ cat: "SYSTEM", title: t("recBannerTitle"), desc: t("recBannerDesc") });
    }
    const openRec = state.reconciliations.filter((r) => r.flag === "PERLU_DIPERIKSA").length;
    if (openRec > 0) items.push({ cat: "ORDER", title: `${t("navReconcile")} (${openRec})`, desc: t("recSub") });
    const actRes = state.reservations.filter((r) => r.status === "ACTIVE").length;
    if (actRes > 0) items.push({ cat: "ORDER", title: `${t("navReservations")} (${actRes})`, desc: t("resFormSub") });
    const lowPos = state.products.filter((p) => p.bucket !== "QUARANTINE").filter((p) => availBal(getBal(p.sku, "POS-A1") || { physical: 0, reserved: 0 }) <= lowStockThreshold).length;
    if (lowPos > 0) items.push({ cat: "STOCK", title: `${t("dashLowTitle")}: ${lowPos}`, desc: t("lowStockPlaceholderBadge") });
    return items;
  }
  function updateNotifBadge() {
    const badge = document.getElementById("notifBadge");
    if (!badge) return;
    const total = buildNotificationItems().length;
    const unread = Math.max(0, total - notifMarkReadCount);
    badge.textContent = String(unread);
    badge.hidden = unread === 0;
  }
  function renderNotifications() {
    const box = document.getElementById("notifList");
    if (!box) return;
    const items = buildNotificationItems().filter((it) => notifCatFilter === "ALL" || it.cat === notifCatFilter);
    box.innerHTML = items.length ? items.map((it) => `<div class="notif-item"><strong>${escapeHtml(it.title)}</strong><span>${escapeHtml(it.desc)}</span></div>`).join("") : `<div class="hint">—</div>`;
    updateNotifBadge();
  }
  document.querySelectorAll("[data-notif-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      notifCatFilter = btn.dataset.notifCat || "ALL";
      document.querySelectorAll("[data-notif-cat]").forEach((b) => b.classList.toggle("active", b === btn));
      renderNotifications();
    });
  });
  document.getElementById("btnNotifReadAll")?.addEventListener("click", () => {
    notifMarkReadCount = buildNotificationItems().length;
    updateNotifBadge();
    toast(t("btnMarkRead"));
  });
  document.getElementById("btnFlowPos")?.addEventListener("click", () => openPosWindow());
  document.getElementById("btnJumpCart")?.addEventListener("click", () => {
    document.getElementById("cartPanel")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.getElementById("histSearch")?.addEventListener("input", renderAll);
  document.getElementById("histMethod")?.addEventListener("change", renderAll);

  document.getElementById("auditSearch")?.addEventListener("input", renderAll);
  ["repPeriod", "repCatFilter", "repPayFilter"].forEach((id) => document.getElementById(id)?.addEventListener("change", renderAll));
  document.getElementById("btnRepRefresh")?.addEventListener("click", () => { renderAll(); toast(t("btnRefresh")); });
  document.getElementById("btnRepPrint")?.addEventListener("click", () => window.print());
  document.getElementById("btnRepExportCsv")?.addEventListener("click", () => {
    const rows = [["NoNota", "Waktu", "Pelanggan", "Metode", "TotalBersih"]];
    state.sales.forEach((s) => rows.push([s.sale_no, s.ts, s.customer_name || t("walkIn"), s.method, saleNet(s)]));
    const csv = rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "nexora_laporan_penjualan_mock.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(t("btnExportCsv"));
  });
  let activeRepSub = "sales";
  let activeInvView = "list";
  let activeMdSub = "catalog";
  let activeMdLayout = "grid";

  function renderMasterData() {
    const skuEl = document.getElementById("mdKpiSku");
    if (!skuEl) return;
    const catSet = new Set(state.products.map((p) => prodCategory(p)));
    const unitSet = new Set(state.products.map((p) => p.unit || "—"));
    const noImg = state.products.filter((p) => !p.image).length;
    skuEl.textContent = String(state.products.length);
    document.getElementById("mdKpiCat").textContent = String(catSet.size);
    document.getElementById("mdKpiUnit").textContent = String(unitSet.size);
    document.getElementById("mdKpiNoImg").textContent = String(noImg);

    const catCard = document.getElementById("mdCatalogCard");
    const subCard = document.getElementById("mdSubCard");
    const subTitle = document.getElementById("mdSubTitle");
    const subBody = document.getElementById("mdSubBody");
    const subBadge = document.getElementById("mdSubBadge");

    if (activeMdSub === "catalog") {
      catCard.hidden = false;
      subCard.hidden = true;
      const q = (document.getElementById("mdSearch")?.value || "").toLowerCase();
      const cf = document.getElementById("mdCatFilter")?.value || "ALL";
      const list = state.products.filter((p) =>
        (cf === "ALL" || prodCategory(p) === cf) &&
        (!q || p.sku.toLowerCase().includes(q) || p.name.toLowerCase().includes(q) || (p.brand || "").toLowerCase().includes(q))
      );
      const body = document.getElementById("mdCatalogBody");
      if (activeMdLayout === "grid") {
        body.innerHTML = `<div class="md-grid">${list.map((p) => {
          const isQ = p.bucket === "QUARANTINE";
          const bCls = isQ ? "quarantine" : (p.bucket === "BUNDLE" ? "bundle" : "sell");
          return `<div class="md-prod-card" data-md-detail="${escapeHtml(p.sku)}">
            <div class="pos-thumb">${thumbInner(p, isQ)}</div>
            <div class="p-sku"><span>${escapeHtml(p.sku)}</span><span class="badge ${bCls}">${labelBucket(p.bucket)}</span></div>
            <strong>${escapeHtml(p.name)}</strong>
            <div class="md-meta">${escapeHtml(p.brand || "—")} • ${escapeHtml(p.unit)}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <span class="p-price">${p.price ? "Rp " + fmt(p.price) : "—"}</span>
              <button type="button" class="btn sm" data-md-edit="${escapeHtml(p.sku)}">${t("btnEditImg")}</button>
            </div>
          </div>`;
        }).join("")}</div>`;
      } else {
        body.innerHTML = `<div class="table-wrap"><table><thead><tr><th>${t("colSku")}</th><th>${t("colProdName")}</th><th>${t("colUnit")}</th><th>${t("colStatus")}</th><th class="num">${t("colPrice")}</th><th>${t("colAction")}</th></tr></thead><tbody>${
          list.map((p) => {
            const isQ = p.bucket === "QUARANTINE";
            const bCls = isQ ? "quarantine" : (p.bucket === "BUNDLE" ? "bundle" : "sell");
            return `<tr><td>${escapeHtml(p.sku)}</td><td><strong>${escapeHtml(p.name)}</strong>${p.brand ? `<span class="prod-brand">${escapeHtml(p.brand)}</span>` : ""}</td><td>${escapeHtml(p.unit)}</td><td><span class="badge ${bCls}">${labelBucket(p.bucket)}</span></td><td class="num">${p.price ? "Rp " + fmt(p.price) : "—"}</td><td><div class="row-actions"><button type="button" class="btn sm" data-md-detail="${escapeHtml(p.sku)}">${t("btnDetail")}</button><button type="button" class="btn sm" data-md-edit="${escapeHtml(p.sku)}">${t("btnEditImg")}</button></div></td></tr>`;
          }).join("")
        }</tbody></table></div>`;
      }
      body.querySelectorAll("[data-md-edit]").forEach((btn) => {
        btn.onclick = (ev) => { ev.stopPropagation(); openEditProduct(btn.dataset.mdEdit); };
      });
      body.querySelectorAll("[data-md-detail]").forEach((el) => {
        el.onclick = () => {
          const p = getProd(el.dataset.mdDetail);
          if (!p) return;
          const bals = state.balances.filter((b) => b.sku === p.sku);
          openContextDrawer(`${p.sku} — ${p.name}`, renderSummaryBox([
            { label: t("colSku"), value: p.sku },
            { label: t("colUnit"), value: p.unit },
            { label: t("colStatus"), value: labelBucket(p.bucket) },
            { label: t("colPrice"), value: p.price ? `Rp ${fmt(p.price)}` : "—", variant: "total" }
          ]) + bals.map((b) => `<div class="notif-item"><strong>${escapeHtml(locName(b.location_id))}</strong><span>${t("colPhysical")}: ${b.physical} • ${t("colReserved")}: ${b.reserved} • ${t("lblReadyShort")}: ${availBal(b)}</span></div>`).join(""));
        };
      });
      return;
    }

    catCard.hidden = true;
    subCard.hidden = false;
    subBadge.hidden = activeMdSub !== "prices";
    if (activeMdSub === "categories") {
      subTitle.textContent = t("mdTabCat");
      const allCats = getAllCategories();
      const map = {};
      state.products.forEach((p) => { const k = prodCategory(p); map[k] = (map[k] || 0) + 1; });
      const rows = allCats.map((c) => {
        const cnt = map[c.code] || 0;
        const canDel = !c.builtin && cnt === 0;
        return `<tr><td><strong>${escapeHtml(c.label)}</strong><span class="prod-brand">${escapeHtml(c.code)}${c.builtin ? " • Bawaan" : " • Kustom"}</span></td><td class="num">${cnt}</td><td><div class="row-actions">${!c.builtin ? `<button type="button" class="btn sm" data-edit-cat="${escapeHtml(c.code)}">${t("btnEditImg")}</button>${canDel ? `<button type="button" class="btn sm danger" data-del-cat="${escapeHtml(c.code)}">Hapus</button>` : `<span class="hint" style="margin:0;">Dipakai</span>`}` : `<span class="hint" style="margin:0;">Bawaan</span>`}</div></td></tr>`;
      }).join("");
      subBody.innerHTML = `
        <div class="filters" style="margin-bottom:10px;">
          <input id="mdNewCatName" type="text" placeholder="Tambah kategori baru (mis: Frozen Food)..." style="flex:1;min-width:200px;" />
          <button type="button" class="btn primary sm" id="btnMdAddCat">+ Tambah Kategori</button>
        </div>
        <div class="table-wrap"><table><thead><tr><th>${t("repCatLbl")}</th><th class="num">SKU</th><th>${t("colAction")}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
      document.getElementById("btnMdAddCat").onclick = () => {
        if (!guardRecovery("addCategory")) return;
        const name = (document.getElementById("mdNewCatName").value || "").trim();
        if (!name) return toast("Nama kategori wajib diisi.");
        const code = "CAT-" + name.toUpperCase().replace(/[^A-Z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 20);
        if (!Array.isArray(state.customCategories)) state.customCategories = [];
        if (getAllCategories().some((c) => c.code === code || c.label.toLowerCase() === name.toLowerCase())) {
          return toast("Kategori sudah ada.");
        }
        state.customCategories.push({ code, label: name });
        logAudit("Tambah Kategori", code, "Berhasil", name);
        saveState(); syncCategoryAndUnitSelects(); renderMasterData();
      };
      subBody.querySelectorAll("[data-edit-cat]").forEach((btn) => {
        btn.onclick = () => {
          if (!guardRecovery("editCategory")) return;
          const c = (state.customCategories || []).find((x) => x.code === btn.dataset.editCat);
          if (!c) return;
          const next = prompt("Ubah nama kategori:", c.label);
          if (!next || !next.trim()) return;
          c.label = next.trim();
          logAudit("Ubah Kategori", c.code, "Berhasil", c.label);
          saveState(); syncCategoryAndUnitSelects(); renderMasterData();
        };
      });
      subBody.querySelectorAll("[data-del-cat]").forEach((btn) => {
        btn.onclick = () => {
          if (!guardRecovery("delCategory")) return;
          const code = btn.dataset.delCat;
          if (state.products.some((p) => prodCategory(p) === code)) return toast("Kategori masih dipakai produk.");
          state.customCategories = (state.customCategories || []).filter((x) => x.code !== code);
          logAudit("Hapus Kategori", code, "Berhasil", "");
          saveState(); syncCategoryAndUnitSelects(); renderMasterData();
        };
      });
    } else if (activeMdSub === "units") {
      subTitle.textContent = t("mdTabUnit");
      const allUnits = getAllUnits();
      const map = {};
      state.products.forEach((p) => { const k = p.unit || "—"; map[k] = (map[k] || 0) + 1; });
      const rows = allUnits.map((u) => {
        const cnt = map[u] || 0;
        const isBuiltin = BUILTIN_UNITS.includes(u);
        return `<tr><td><strong>${escapeHtml(u)}</strong><span class="prod-brand">${isBuiltin ? "Bawaan" : "Kustom"}</span></td><td class="num">${cnt}</td><td>${!isBuiltin && cnt === 0 ? `<button type="button" class="btn sm danger" data-del-unit="${escapeHtml(u)}">Hapus</button>` : `<span class="hint" style="margin:0;">${cnt > 0 ? "Dipakai" : "Bawaan"}</span>`}</td></tr>`;
      }).join("");
      subBody.innerHTML = `
        <div class="filters" style="margin-bottom:10px;">
          <input id="mdNewUnitName" type="text" placeholder="Tambah satuan baru (mis: Ikat, Tray, Jerigen)..." style="flex:1;min-width:200px;" />
          <button type="button" class="btn primary sm" id="btnMdAddUnit">+ Tambah Satuan</button>
        </div>
        <div class="table-wrap"><table><thead><tr><th>${t("colUnit")}</th><th class="num">SKU</th><th>${t("colAction")}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
      document.getElementById("btnMdAddUnit").onclick = () => {
        if (!guardRecovery("addUnit")) return;
        const name = (document.getElementById("mdNewUnitName").value || "").trim();
        if (!name) return toast("Nama satuan wajib diisi.");
        if (!Array.isArray(state.customUnits)) state.customUnits = [];
        if (getAllUnits().some((u) => u.toLowerCase() === name.toLowerCase())) {
          return toast("Satuan sudah ada.");
        }
        state.customUnits.push(name);
        logAudit("Tambah Satuan", name, "Berhasil", "");
        saveState(); syncCategoryAndUnitSelects(); renderMasterData();
      };
      subBody.querySelectorAll("[data-del-unit]").forEach((btn) => {
        btn.onclick = () => {
          if (!guardRecovery("delUnit")) return;
          const u = btn.dataset.delUnit;
          if (state.products.some((p) => p.unit === u)) return toast("Satuan masih dipakai produk.");
          state.customUnits = (state.customUnits || []).filter((x) => x !== u);
          logAudit("Hapus Satuan", u, "Berhasil", "");
          saveState(); syncCategoryAndUnitSelects(); renderMasterData();
        };
      });
    } else if (activeMdSub === "prices") {
      subTitle.textContent = t("mdTabPrice");
      subBody.innerHTML = `<div class="sim-security-note" style="margin-bottom:8px;">${escapeHtml(t("matDec04Short"))} — Harga modal hanya menampilkan catatan penerimaan terakhir; rumus HPP/MWA &amp; margin tidak dikunci.</div><div class="table-wrap"><table><thead><tr><th>${t("colSku")}</th><th>${t("colProdName")}</th><th class="num">${t("colPrice")}</th><th class="num">${t("colCost")}</th><th class="num">Margin</th></tr></thead><tbody>${
        state.products.map((p) => {
          const lastRcv = state.receivings.find((r) => r.sku === p.sku);
          return `<tr><td>${escapeHtml(p.sku)}</td><td>${escapeHtml(p.name)}</td><td class="num">${p.price ? "Rp " + fmt(p.price) : "—"}</td><td class="num">${lastRcv ? "Rp " + fmt(lastRcv.cost) : "—"}</td><td class="num"><span class="badge reserved">Pending</span></td></tr>`;
        }).join("")
      }</tbody></table></div>`;
    } else if (activeMdSub === "areas") {
      subTitle.textContent = t("mdTabArea");
      const customLocs = Array.isArray(state.customLocations) ? state.customLocations : [];
      const locs = [
        { id: "POS-A1", builtin: true, sellable: true },
        { id: "GUD-A1", builtin: true, sellable: true },
        { id: "QRN-A1", builtin: true, sellable: false },
        ...customLocs.map((c) => ({ id: c.id, builtin: false, sellable: Boolean(c.sellable) }))
      ];
      const rows = locs.map((lc) => {
        const bs = state.balances.filter((b) => b.location_id === lc.id);
        const totPhys = bs.reduce((a, b) => a + b.physical, 0);
        const canDel = !lc.builtin && totPhys === 0;
        const typeBadge = lc.sellable ? `<span class="badge sell">Siap Jual</span>` : `<span class="badge quarantine">Non-Jual</span>`;
        const actions = lc.builtin
          ? `<span class="hint" style="margin:0;">Bawaan</span>`
          : `<div class="row-actions"><button type="button" class="btn sm" data-edit-loc="${escapeHtml(lc.id)}">${t("btnEditImg")}</button>${canDel ? `<button type="button" class="btn sm danger" data-del-loc="${escapeHtml(lc.id)}">Hapus</button>` : `<span class="hint" style="margin:0;">Berisi Stok</span>`}</div>`;
        return `<tr><td><strong>${escapeHtml(locName(lc.id))}</strong><span class="prod-brand">${escapeHtml(lc.id)} ${lc.builtin ? "• Bawaan" : "• Kustom"}</span></td><td>${typeBadge}</td><td class="num">${bs.length}</td><td class="num">${fmt(totPhys)}</td><td class="num">${fmt(bs.reduce((a, b) => a + b.reserved, 0))}</td><td class="num"><strong>${fmt(bs.reduce((a, b) => a + availBal(b), 0))}</strong></td><td>${actions}</td></tr>`;
      }).join("");
      subBody.innerHTML = `
        <div class="filters" style="margin-bottom:10px;">
          <input id="mdNewLocName" type="text" placeholder="Tambah area baru (mis: Rak Promo, Gudang Belakang)..." style="flex:1;min-width:210px;" />
          <select id="mdNewLocType">
            <option value="SELLABLE">Siap Jual</option>
            <option value="NON_SELLABLE">Non-Jual / Karantina</option>
          </select>
          <button type="button" class="btn primary sm" id="btnMdAddLoc">+ Tambah Area</button>
        </div>
        <div class="table-wrap"><table><thead><tr><th>${t("colArea")}</th><th>Tipe</th><th class="num">SKU</th><th class="num">${t("colPhysical")}</th><th class="num">${t("colReserved")}</th><th class="num">${t("colAvail")}</th><th>${t("colAction")}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
      document.getElementById("btnMdAddLoc").onclick = () => {
        if (!guardRecovery("addLocation")) return;
        const name = (document.getElementById("mdNewLocName").value || "").trim();
        const sellable = document.getElementById("mdNewLocType").value === "SELLABLE";
        if (!name) return toast("Nama area wajib diisi.");
        const id = "LOC-" + name.toUpperCase().replace(/[^A-Z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 14);
        if (!Array.isArray(state.customLocations)) state.customLocations = [];
        if (["POS-A1","GUD-A1","QRN-A1", ...state.customLocations.map((x) => x.id)].includes(id) || state.customLocations.some((x) => x.name.toLowerCase() === name.toLowerCase())) {
          return toast("Area penyimpanan sudah ada.");
        }
        state.customLocations.push({ id, name, sellable });
        logAudit("Tambah Area", id, "Berhasil", `${name} (${sellable ? "Siap Jual" : "Non-Jual"})`);
        saveState(); syncCategoryAndUnitSelects(); renderMasterData();
      };
      subBody.querySelectorAll("[data-edit-loc]").forEach((btn) => {
        btn.onclick = () => {
          if (!guardRecovery("editLocation")) return;
          const lc = (state.customLocations || []).find((x) => x.id === btn.dataset.editLoc);
          if (!lc) return;
          const next = prompt("Ubah nama area penyimpanan:", lc.name);
          if (!next || !next.trim()) return;
          lc.name = next.trim();
          logAudit("Ubah Area", lc.id, "Berhasil", lc.name);
          saveState(); syncCategoryAndUnitSelects(); renderMasterData();
        };
      });
      subBody.querySelectorAll("[data-del-loc]").forEach((btn) => {
        btn.onclick = () => {
          if (!guardRecovery("delLocation")) return;
          const id = btn.dataset.delLoc;
          const hasStock = state.balances.some((b) => b.location_id === id && b.physical > 0);
          if (hasStock) return toast("Area masih memiliki stok fisik.");
          state.customLocations = (state.customLocations || []).filter((x) => x.id !== id);
          state.balances = state.balances.filter((b) => b.location_id !== id);
          logAudit("Hapus Area", id, "Berhasil", "");
          saveState(); syncCategoryAndUnitSelects(); renderMasterData();
        };
      });
    }
  }
  document.getElementById("btnMdAddProd")?.addEventListener("click", () => openAddProduct());
  document.getElementById("mdSearch")?.addEventListener("input", renderMasterData);
  document.getElementById("mdCatFilter")?.addEventListener("change", renderMasterData);
  document.querySelectorAll("[data-md-sub]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMdSub = btn.dataset.mdSub || "catalog";
      document.querySelectorAll("[data-md-sub]").forEach((b) => b.classList.toggle("active", b === btn));
      renderMasterData();
    });
  });
  document.querySelectorAll("[data-md-layout]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMdLayout = btn.dataset.mdLayout === "list" ? "list" : "grid";
      document.querySelectorAll("[data-md-layout]").forEach((b) => b.classList.toggle("active", b === btn));
      renderMasterData();
    });
  });
  function renderInvSubView(mode) {
    activeInvView = mode === "transfer" ? "transfer" : "list";
    const isTr = activeInvView === "transfer";
    const trCard = document.getElementById("invTransferView");
    const tblCard = document.getElementById("invTableCard");
    const invKpi = document.getElementById("invKpiWrap") || document.querySelector("#tab-inventory .rep-kpi-grid");
    const invDon = document.getElementById("invDonutWrap") || document.querySelector("#tab-inventory .grid-2");
    if (trCard) trCard.hidden = !isTr;
    if (tblCard) tblCard.hidden = isTr;
    if (invKpi) invKpi.hidden = isTr;
    if (invDon) invDon.hidden = isTr;
    const onInv = state.workspace === "MGMT" && state.activeTab === "inventory";
    document.getElementById("navInvList")?.classList.toggle("active", onInv && !isTr);
    document.getElementById("navInvTransfer")?.classList.toggle("active", onInv && isTr);
  }
  document.querySelectorAll("[data-inv-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = btn.dataset.invView === "transfer" ? "transfer" : "list";
      goTab("inventory");
      renderInvSubView(m);
    });
  });
  function renderRepSubView(k) {
    activeRepSub = k || "sales";
    const card = document.getElementById("repSubView");
    const titleEl = document.getElementById("repSubViewTitle");
    const bodyEl = document.getElementById("repSubViewBody");
    const secSales = document.getElementById("repSecSales");
    const secBot = document.getElementById("repSecBot");
    const secStock = document.getElementById("repSecStock");
    const secAudit = document.getElementById("repSecAudit");
    if (!card || !titleEl || !bodyEl) return;

    const showMain = activeRepSub === "sales";
    if (secSales) secSales.hidden = !showMain;
    if (secBot) secBot.hidden = !showMain;
    if (secStock) secStock.hidden = activeRepSub !== "stock";
    if (secAudit) secAudit.hidden = activeRepSub !== "tx";

    if (["sales", "tx", "stock"].includes(activeRepSub)) {
      card.hidden = true;
      return;
    }
    card.hidden = false;
    if (activeRepSub === "buy") {
      titleEl.textContent = t("repTabBuy");
      const totalSpend = state.receivings.reduce((a, r) => a + (Number(r.qty) || 0) * (Number(r.cost) || 0), 0);
      const totalQty = state.receivings.reduce((a, r) => a + (Number(r.qty) || 0), 0);
      const rows = state.receivings.map((r) => `<tr><td>${escapeHtml(r.id)}</td><td>${escapeHtml(r.supplier)}</td><td>${escapeHtml(r.sku)}</td><td class="num">${r.qty}</td><td class="num">Rp ${fmt(r.cost)}</td><td class="num">Rp ${fmt((Number(r.qty) || 0) * (Number(r.cost) || 0))}</td></tr>`).join("") || `<tr><td colspan="6" style="color:var(--muted)">—</td></tr>`;
      bodyEl.innerHTML = renderSummaryBox([
        { label: t("lblRcvDocs"), value: String(state.receivings.length) },
        { label: t("lblQty"), value: fmt(totalQty) },
        { label: t("finPurchase"), value: `Rp ${fmt(totalSpend)}`, variant: "total" }
      ]) + `<div class="table-wrap" style="margin-top:10px;"><table><thead><tr><th>${t("colDocId")}</th><th>${t("colSupplier")}</th><th>${t("colSku")}</th><th class="num">${t("lblQty")}</th><th class="num">${t("colCost")}</th><th class="num">${t("colTotal")}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    } else if (activeRepSub === "fin") {
      titleEl.textContent = t("repTabFin");
      const netS = state.sales.reduce((a, s) => a + saleNet(s), 0);
      const cashS = state.sales.filter((s) => s.method === "CASH").reduce((a, s) => a + saleNet(s), 0);
      const ncS = netS - cashS;
      const buySpend = state.receivings.reduce((a, r) => a + (Number(r.qty) || 0) * (Number(r.cost) || 0), 0);
      const expTot = state.expenses.reduce((a, e) => a + (Number(e.amount) || 0), 0);
      bodyEl.innerHTML = renderSummaryBox([
        { label: t("finAccCash"), value: `Rp ${fmt(cashS)}` },
        { label: t("finAccBank"), value: `Rp ${fmt(ncS)}` },
        { label: t("finCashIn"), value: `Rp ${fmt(netS)}` },
        { label: t("finPurchase"), value: `Rp ${fmt(buySpend)}` },
        { label: t("finExpense"), value: `Rp ${fmt(expTot)}` },
        { label: t("finNet"), value: `Rp ${fmt(netS - buySpend - expTot)}`, variant: "total" }
      ]) + `<div class="sim-security-note" style="margin-top:8px;">${escapeHtml(t("matTaxPending"))} • ${escapeHtml(t("matDec04Short"))}</div>`;
    } else if (activeRepSub === "cust") {
      titleEl.textContent = t("repTabCust");
      const rows = state.customers.map((c) => {
        const cs = state.sales.filter((s) => s.customer_name === c.name);
        const tot = cs.reduce((a, s) => a + saleNet(s), 0);
        return `<tr><td><strong>${escapeHtml(c.name)}</strong></td><td>${escapeHtml(c.phone || "—")}</td><td class="num">${cs.length}</td><td class="num">Rp ${fmt(tot)}</td></tr>`;
      }).join("") || `<tr><td colspan="4" style="color:var(--muted)">—</td></tr>`;
      bodyEl.innerHTML = renderSummaryBox([
        { label: t("navCustomers"), value: String(state.customers.length) },
        { label: t("execTxLbl"), value: String(state.sales.length) }
      ]) + `<div class="table-wrap" style="margin-top:10px;"><table><thead><tr><th>${t("colCustName")}</th><th>${t("colPhone")}</th><th class="num">Tx</th><th class="num">${t("colTotal")}</th></tr></thead><tbody>${rows}</tbody></table></div><div class="sim-security-note" style="margin-top:8px;">${escapeHtml(t("noteLoyPending"))}</div>`;
    }
  }

  document.querySelectorAll("[data-rep-sub]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.repSub;
      document.querySelectorAll("[data-rep-sub]").forEach((b) => b.classList.toggle("active", b === btn));
      renderRepSubView(k);
    });
  });

  // Event delegation for Customer (Visual 11), Sale (Visual 26), Supplier (Visual 02) & Stock Card (Visual 28) detail drawers
  document.addEventListener("click", (e) => {
    const supBtn = e.target.closest?.("[data-detail-supplier]");
    if (supBtn) {
      const name = supBtn.dataset.detailSupplier;
      const docs = state.receivings.filter((r) => (r.supplier || "—") === name);
      const totalVal = docs.reduce((a, r) => a + (Number(r.qty) || 0) * (Number(r.cost) || 0), 0);
      openContextDrawer(name, renderSummaryBox([
        { label: t("colSupplier"), value: name },
        { label: t("lblRcvDocs"), value: String(docs.length) },
        { label: t("colAmount"), value: `Rp ${fmt(totalVal)}`, variant: "total" }
      ]) + docs.slice(0, 6).map((d) => `<div class="notif-item"><strong>${escapeHtml(d.id)} — ${escapeHtml(d.sku)} ×${d.qty}</strong><span>Rp ${fmt(d.cost)} / unit • ${escapeHtml(locName(d.loc))}</span></div>`).join(""));
      return;
    }
    const scBtn = e.target.closest?.("[data-stock-card]");
    if (scBtn) {
      const sku = scBtn.dataset.stockCard;
      const p = getProd(sku);
      if (!p) return;
      const bals = state.balances.filter((b) => b.sku === sku);
      const rows = bals.map((b) => ({
        label: locName(b.location_id),
        value: `${t("colPhysical")}: ${b.physical} • ${t("colReserved")}: ${b.reserved} • ${t("lblReadyShort")}: ${availBal(b)}`,
        note: b.location_id === "QRN-A1" ? t("noteQrnInvariant") : t("mockLocNote")
      }));
      const logs = state.audit.filter((a) => (a.target || "").includes(sku) || (a.note || "").includes(sku)).slice(0, 5);
      openContextDrawer(`${p.sku} — ${p.name}`, renderSummaryBox(rows) + renderTimeline(logs.map((l) => ({
        state: l.result === "Berhasil" ? "done" : "warn",
        title: `${l.action} (${l.result})`,
        desc: `${(l.ts || "").replace("T", " ").slice(0, 16)} ${l.note || ""}`
      }))));
      return;
    }
    const custBtn = e.target.closest?.("[data-detail-cust]");
    if (custBtn) {
      const c = state.customers.find((x) => x.id === custBtn.dataset.detailCust);
      if (!c) return;
      const custSales = state.sales.filter((s) => s.customer_name === c.name);
      const totalSpent = custSales.reduce((a, s) => a + saleNet(s), 0);
      openContextDrawer(c.name, renderSummaryBox([
        { label: t("colCustName"), value: c.name },
        { label: t("colPhone"), value: c.phone || "—" },
        { label: t("colNote"), value: c.note || "—" },
        { label: t("execTxLbl"), value: `${custSales.length}` },
        { label: t("execRevLbl"), value: `Rp ${fmt(totalSpent)}`, variant: "total" }
      ]) + `<div class="sim-security-note">${escapeHtml(t("noteLoyPending"))}</div>`);
      return;
    }
    const saleBtn = e.target.closest?.("[data-detail-sale]");
    if (saleBtn) {
      const s = state.sales.find((x) => x.sale_no === saleBtn.dataset.detailSale);
      if (!s) return;
      const st = saleStatus(s);
      const itemsHtml = (s.items || []).map((i) => `<div class="notif-item"><strong>${escapeHtml(i.name)} ×${i.qty}</strong><span>Rp ${fmt(i.price * i.qty)}</span></div>`).join("");
      openContextDrawer(`${s.sale_no}`, renderSummaryBox([
        { label: t("colCustomer"), value: s.customer_name || t("walkIn") },
        { label: t("colPayment"), value: labelMethod(s.method) },
        { label: t("colStatus"), value: `<span class="badge ${st.cls}">${escapeHtml(st.label)}</span>`, rawHtml: true },
        { label: t("sumTotal"), value: `Rp ${fmt(saleNet(s))}`, variant: "total" }
      ]) + itemsHtml);
    }
  });
  function openNotifPanel() {
    lastFocusedTrigger = document.activeElement;
    renderNotifications();
    document.getElementById("notifPanel")?.classList.add("open");
    setAriaExpanded("btnNotif", true);
    document.getElementById("btnCloseNotif")?.focus();
  }
  function closeNotifPanel() {
    const el = document.getElementById("notifPanel");
    if (!el || !el.classList.contains("open")) return;
    el.classList.remove("open");
    setAriaExpanded("btnNotif", false);
    restoreFocus();
  }
  document.getElementById("btnNotif")?.addEventListener("click", () => {
    const open = document.getElementById("notifPanel")?.classList.contains("open");
    if (open) closeNotifPanel(); else openNotifPanel();
  });
  document.getElementById("btnCloseNotif")?.addEventListener("click", closeNotifPanel);

  // Command Launcher (Ctrl+K — Visual 07 grouped results + local recent searches)
  function rememberCmdSearch(term) {
    const clean = String(term || "").trim();
    if (!clean) return;
    cmdRecentSearches = [clean, ...cmdRecentSearches.filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, 5);
  }
  function renderCmdList(q) {
    const query = (q || "").trim().toLowerCase();
    const listEl = document.getElementById("cmdList");
    const recEl = document.getElementById("cmdRecent");
    if (recEl) {
      recEl.innerHTML = cmdRecentSearches.map((r) => `<button type="button" class="cmd-recent-chip" data-cmd-recent="${escapeHtml(r)}">${escapeHtml(r)}</button>`).join("");
      recEl.querySelectorAll("[data-cmd-recent]").forEach((chip) => {
        chip.onclick = () => {
          const inp = document.getElementById("cmdInput");
          if (inp) { inp.value = chip.dataset.cmdRecent; renderCmdList(inp.value); inp.focus(); }
        };
      });
    }
    if (!listEl) return;
    const mods = getModuleCatalog().filter((m) => !query || t(m.labelKey).toLowerCase().includes(query) || m.tab.includes(query)).map((m) => ({
      label: t(m.labelKey), cat: t(m.groupKey), action: () => { rememberCmdSearch(q); closeCmdLauncher(); goTab(m.tab); }
    }));
    const skus = query ? state.products.filter((p) => p.sku.toLowerCase().includes(query) || p.name.toLowerCase().includes(query)).slice(0, 5).map((p) => ({
      label: `${p.sku} — ${p.name}`, cat: labelBucket(p.bucket), action: () => {
        rememberCmdSearch(q); closeCmdLauncher();
        document.getElementById("invSearch").value = p.sku;
        goTab("inventory");
      }
    })) : [];
    const custs = query ? state.customers.filter((c) => (c.name || "").toLowerCase().includes(query) || (c.phone || "").includes(query)).slice(0, 4).map((c) => ({
      label: `${c.name}`, cat: c.phone || "—", action: () => { rememberCmdSearch(q); closeCmdLauncher(); goTab("customers"); }
    })) : [];
    const sales = query ? state.sales.filter((s) => (s.sale_no || "").toLowerCase().includes(query) || (s.customer_name || "").toLowerCase().includes(query)).slice(0, 4).map((s) => ({
      label: `${s.sale_no} — Rp ${fmt(saleNet(s))}`, cat: labelMethod(s.method), action: () => { rememberCmdSearch(q); closeCmdLauncher(); setWorkspace("POS", "pos-history"); }
    })) : [];

    const groups = [
      ["MOD", t("cmdGrpMod"), mods],
      ["SKU", t("cmdGrpSku"), skus],
      ["CUST", t("cmdGrpCust"), custs],
      ["SALE", t("cmdGrpSale"), sales]
    ].filter(([tk, , arr]) => (cmdTabFilter === "ALL" || cmdTabFilter === tk) && arr.length > 0);
    const flat = [];
    let html = "";
    groups.forEach(([, gLbl, arr]) => {
      html += `<div class="cmd-group-label">${escapeHtml(gLbl)}</div>`;
      arr.forEach((c) => {
        const idx = flat.length;
        flat.push(c);
        html += `<button type="button" class="cmd-item" data-cmd-idx="${idx}"><span>${escapeHtml(c.label)}</span><span class="cmd-cat">${escapeHtml(c.cat)}</span></button>`;
      });
    });
    listEl.innerHTML = html || `<div class="hint" style="padding:10px;">—</div>`;
    listEl.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      btn.onclick = () => { const c = flat[Number(btn.dataset.cmdIdx)]; if (c) c.action(); };
    });
  }
  function openCmdLauncher() {
    lastFocusedTrigger = document.activeElement;
    document.getElementById("cmdLauncher")?.classList.add("open");
    setAriaExpanded("btnCmdLauncher", true);
    const inp = document.getElementById("cmdInput");
    if (inp) { inp.value = ""; renderCmdList(""); inp.focus(); }
  }
  function closeCmdLauncher() {
    const el = document.getElementById("cmdLauncher");
    if (!el || !el.classList.contains("open")) return;
    el.classList.remove("open");
    setAriaExpanded("btnCmdLauncher", false);
    restoreFocus();
  }
  document.getElementById("btnCmdLauncher")?.addEventListener("click", openCmdLauncher);
  document.getElementById("btnCloseCmd")?.addEventListener("click", closeCmdLauncher);
  document.getElementById("cmdInput")?.addEventListener("input", (e) => renderCmdList(e.target.value));
  document.querySelectorAll("[data-cmd-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      cmdTabFilter = btn.dataset.cmdTab || "ALL";
      document.querySelectorAll("[data-cmd-tab]").forEach((b) => b.classList.toggle("active", b === btn));
      renderCmdList(document.getElementById("cmdInput")?.value || "");
    });
  });
  document.getElementById("cmdLauncher")?.addEventListener("click", (e) => { if (e.target.id === "cmdLauncher") closeCmdLauncher(); });

  // Contextual Drawer Host
  function openContextDrawer(title, bodyHtml) {
    lastFocusedTrigger = document.activeElement;
    const tEl = document.getElementById("drawerTitle");
    const bEl = document.getElementById("contextDrawerBody");
    if (tEl) tEl.textContent = title || t("drawerTitle");
    if (bEl) bEl.innerHTML = bodyHtml || "";
    document.getElementById("contextDrawer")?.classList.add("open");
    document.getElementById("btnCloseDrawer")?.focus();
  }
  function closeContextDrawer() {
    const el = document.getElementById("contextDrawer");
    if (!el || !el.classList.contains("open")) return;
    el.classList.remove("open");
    restoreFocus();
  }
  document.getElementById("btnCloseDrawer")?.addEventListener("click", closeContextDrawer);
  document.getElementById("contextDrawer")?.addEventListener("click", (e) => { if (e.target.id === "contextDrawer") closeContextDrawer(); });

  // Recovery Banner Actions
  document.getElementById("btnRecInspect")?.addEventListener("click", () => {
    const len = corruptRawSnapshot ? corruptRawSnapshot.length : 0;
    const box = renderSummaryBox([
      { label: "Status", value: storageStatus },
      { label: "Key", value: STORAGE_KEY },
      { label: "Raw length", value: `${len} chars` }
    ]);
    openContextDrawer(t("recBannerTitle"), `<p>${escapeHtml(t("recBannerDesc"))}</p>${box}<p>${escapeHtml(t("msgRecoveryBlocked"))}</p>`);
  });
  document.getElementById("btnRecReset")?.addEventListener("click", doReset);

  // P1.1: Accessible focus trap for active overlay / dialog containers
  function getActiveFocusTrapContainer() {
    const candidates = ["cmdLauncher", "moduleLauncher", "contextDrawer", "receiveModal", "returnModal", "productModal", "purchaseReturnModal", "receiptModal"];
    for (const id of candidates) {
      const el = document.getElementById(id);
      if (el && el.classList.contains("open")) return el;
    }
    return null;
  }

  // Global Keyboard Shortcuts: Ctrl+K / Cmd+K, Tab focus trap & Escape stack
  function closeAllOverlays() {
    closeCmdLauncher();
    closeNotifPanel();
    closeModuleLauncher();
    closeContextDrawer();
    ["receiveModal","returnModal","productModal","purchaseReturnModal","receiptModal"].forEach((id) => document.getElementById(id)?.classList.remove("open"));
    closeSidebarDrawer();
    restoreFocus();
  }
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      const open = document.getElementById("cmdLauncher")?.classList.contains("open");
      if (open) closeCmdLauncher(); else openCmdLauncher();
      return;
    }
    if (e.key === "F2" && document.getElementById("tab-pos-checkout")?.classList.contains("active")) {
      e.preventDefault();
      document.getElementById("posSearch")?.focus();
      return;
    }
    if (e.key === "F12" && document.getElementById("tab-pos-checkout")?.classList.contains("active") && hasActiveCart()) {
      e.preventDefault();
      document.getElementById("btnCheckout")?.click();
      return;
    }
    if (e.key === "Tab") {
      const trap = getActiveFocusTrapContainer();
      if (trap) {
        const focusables = Array.from(trap.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
          .filter((el) => el.offsetParent !== null);
        if (focusables.length) {
          const first = focusables[0], last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault(); last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault(); first.focus();
          }
        }
      }
      return;
    }
    if (e.key === "Escape") {
      if (document.getElementById("cmdLauncher")?.classList.contains("open")) return closeCmdLauncher();
      if (document.getElementById("notifPanel")?.classList.contains("open")) return closeNotifPanel();
      if (document.getElementById("moduleLauncher")?.classList.contains("open")) return closeModuleLauncher();
      if (document.getElementById("contextDrawer")?.classList.contains("open")) return closeContextDrawer();
      const openModal = ["receiveModal","returnModal","productModal","purchaseReturnModal","receiptModal"].find((id) => document.getElementById(id)?.classList.contains("open"));
      if (openModal) { document.getElementById(openModal).classList.remove("open"); restoreFocus(); return; }
      if (document.getElementById("appSidebar")?.classList.contains("drawer-open")) return closeSidebarDrawer();
    }
  });

  // Diagnostic & UI shell hooks (read-only / safe helpers)
  window.NEXORA_STORAGE_DIAG = {
    getStatus: () => storageStatus,
    hasCorruptSnapshot: () => corruptRawSnapshot !== null,
    attemptRecovery: (payload, reason) => attemptStorageRecovery(payload, reason),
    saveState: () => saveState(),
    migrateStateForTest: (payload) => migrateState(payload, false),
    nextReceivingIdForTest: (list) => nextReceivingId(list)
  };
  window.NEXORA_UI_HOOKS = {
    hasActiveCart,
    isCartDirty,
    getStorageStatus: () => storageStatus,
    openCommandLauncher: openCmdLauncher,
    openModuleLauncher,
    openContextDrawer,
    closeAllOverlays
  };

    // Phase 4 & 5 Interactive Read-Only Preview Drawers (Visuals 01,03,19,22,25,29 & 05,09,10,14,31)
  const SHELL_PREVIEWS = {
    "01": { title: "01 — Tax Management", status: "TAX-01: Pending Owner", rows: [["Pajak Keluaran", "Placeholder"], ["Pajak Terutang", "Placeholder"], ["DPP", "Pending"], ["Tarif PPN 11%", "Belum dikunci"]], steps: [["Konfigurasi Aturan Pajak", "draft"], ["Validasi Transaksi", ""], ["Rekonsiliasi & Selisih", ""], ["Ekspor Laporan Pajak", ""]], note: "Aturan pajak, snapshot tarif, dan pembulatan wajib disetujui Owner sebelum aktif." },
    "03": { title: "03 — Backup & Restore Center", status: "DEC-05: Proposed", rows: [["Mode Saat Ini", "Ekspor/Impor JSON Manual"], ["Backup Otomatis", "Pending DEC-05"], ["Storage Target", "Supabase / Cloud"], ["Status", "Read-Only Preview"]], steps: [["Buat Backup", "done"], ["Verifikasi Integritas", ""], ["Pratinjau Pemulihan", ""], ["Konfirmasi Restore", ""]], note: "Saat offline, gunakan tombol Ekspor/Impor JSON di Pengaturan Sistem." },
    "19": { title: "19 — Visual RBAC Matrix Grid", status: "UI Simulation Only", rows: [["OWNER", "Akses Penuh (Simulasi)"], ["ADMIN", "Stok, Pembelian, Laporan"], ["CASHIER", "POS & Reservasi"], ["Backend Auth / RLS", "CP-04 Locked"]], steps: [["Pilih Peran", "done"], ["Filter Menu Sidebar", "done"], ["Validasi Server RLS", ""]], note: "Pembatasan peran UI bukan pengganti autentikasi server & PostgreSQL RLS." },
    "22": { title: "22 — Loyalty & Membership", status: "LOY-01: Planned", rows: [["Tier Member", "Belum aktif"], ["Aturan Earn Poin", "Pending Owner"], ["Aturan Redeem", "Pending Owner"], ["Kedaluwarsa Poin", "Pending Owner"]], steps: [["Daftar Member", "done"], ["Kumpulkan Poin", ""], ["Tukar Reward", ""]], note: "Data pelanggan dasar sudah aktif di menu Pelanggan (CRM)." },
    "25": { title: "25 — Cost & Inventory Valuation", status: "DEC-04: Deferred", rows: [["Metode Costing", "Belum dikunci (DEC-04)"], ["HPP / MWA", "Pending Owner"], ["Valuasi Stok", "Pending Owner"], ["Margin Laba", "Pending Owner"]], steps: [["Penerimaan RCV", "done"], ["Catat Harga Modal", "done"], ["Kunci Rumus MWA", ""]], note: "Rumus Harga Pokok Rata-rata sengaja belum dikunci sampai keputusan Owner." },
    "29": { title: "29 — Promotion & Campaign", status: "PRM-01: Planned", rows: [["Voucher / Kupon", "Planned"], ["Promo Bundle", "Dasar aktif (SKU Paket)"], ["Kuota & Stacking", "Pending Owner"], ["Jadwal Otomatis", "Planned"]], steps: [["Buat Kampanye", ""], ["Atur Kuota & Syarat", ""], ["Evaluasi Dampak", ""]], note: "Diskon manual nominal/persen sudah tersedia di Kasir (POS)." },
    "05": { title: "05 — Multi-Branch Management", status: "Future Scope", rows: [["Cabang Aktif", "1 (Toko Utama Mock)"], ["Multi-Cabang", "Out of MVP"], ["Sinkronisasi Cabang", "Future"], ["Perbandingan Cabang", "Future"]], steps: [["Single Store MVP", "done"], ["Skema Multi-Tenant", ""], ["Ekspansi Cabang", ""]], note: "Arsitektur database sudah disiapkan tenant-aware untuk ekspansi nanti." },
    "09": { title: "09 — Hardware & Peripherals", status: "Future Scope", rows: [["Barcode Scanner", "Keyboard Wedge (F2)"], ["Printer Struk", "window.print() HTML"], ["Cash Drawer", "Future"], ["Timbangan Digital", "Future"]], steps: [["Browser Print", "done"], ["USB/BT Printer", ""], ["Diagnostik Perangkat", ""]], note: "Saat ini scanner USB mode keyboard & cetak struk browser sudah bisa dipakai." },
    "10": { title: "10 — Inter-Branch Transfer", status: "Future Scope", rows: [["Mutasi Internal Area", "Aktif (Inventory)"], ["Transfer Antar Cabang", "Out of MVP"], ["In-Transit Stock", "Future"], ["Discrepancy Flow", "Future"]], steps: [["Pindah Area Lokal", "done"], ["Surat Jalan Cabang", ""], ["Terima & Verifikasi", ""]], note: "Pemindahan antar area lokal (Gudang/Rak Kasir/Kustom) sudah aktif." },
    "14": { title: "14 — System Health Monitor", status: "DEC-06: Proposed", rows: [["App Mode", "Offline / Zero Network"], ["Storage Status", storageStatus], ["Database Server", "Belum Terhubung"], ["Alerting", "Pending DEC-06"]], steps: [["Guard LocalStorage", "done"], ["Koneksi Supabase", ""], ["Monitoring Uptime", ""]], note: "Pemantauan server/API produksi baru aktif setelah CP-04 dibuka." },
    "31": { title: "31 — Employee & Workforce HR", status: "Future Scope", rows: [["Role Simulasi", "3 Peran (Owner/Admin/Cashier)"], ["Jadwal Shift", "Future"], ["Absensi Staf", "Future"], ["Penggajian", "Future"]], steps: [["Rekap Shift Kasir", "done"], ["Manajemen Jadwal", ""], ["Payroll Integration", ""]], note: "Tutup shift kasir dasar sudah tersedia di ruang Kasir (POS)." }
  };
  document.querySelectorAll("[data-shell-preview]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cfg = SHELL_PREVIEWS[btn.dataset.shellPreview];
      if (!cfg) return;
      const rows = cfg.rows.map(([l, v]) => ({ label: l, value: v }));
      const steps = cfg.steps.map(([tLbl, st]) => ({ state: st, title: tLbl, desc: st === "done" ? "Tersedia di prototipe lokal" : "Menunggu tahap / keputusan Owner" }));
      openContextDrawer(cfg.title, `<div style="margin-bottom:8px;"><span class="maturity-pill maturity-pending">${escapeHtml(cfg.status)}</span></div>${renderSummaryBox(rows)}${renderTimeline(steps)}<div class="sim-security-note">${escapeHtml(cfg.note)}</div>`);
    });
  });

  // Strict initialization order: loadState() -> applyRolePermissions() -> renderAll()
  applyRolePermissions();
  syncCategoryAndUnitSelects();
  renderAll();
  renderRepSubView(activeRepSub);
  renderInvSubView(activeInvView);
  renderMasterData();
})();
