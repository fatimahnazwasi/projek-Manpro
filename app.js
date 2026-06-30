// Engine Script Aplikasi SIMPONI menggunakan Vue.js 3 & Chart.js
const { createApp, ref, computed, onMounted, nextTick } = Vue;

createApp({
  setup() {
    // AUTHENTICATION STATE (Fasilitas Login Alur Bisnis)
    const isLoggedIn = ref(false);
    const loggedInUserNip = ref("");
    const loginForm = ref({
      role: "Admin Dinas", // Default awal pilihan role
      username: "",
      password: "",
    });

    // State Navigasi & Otoritas Role Utama
    const currentTab = ref("dashboard");
    const currentRole = ref("Admin Dinas");
    const searchQuery = ref("");
    const filterKecamatan = ref("");
    const showAlertDropdown = ref(false);
    const fileInput = ref(null);

    let chartInstance = null;
    const projects = ref([]);

    // Tarik Data dari projects.json luar
    const loadProjectData = async () => {
      try {
        const response = await fetch("data/projects.json");
        projects.value = await response.json();
        // Jika sedang di tab s-curve, langsung picu render chart
        if (isLoggedIn.value && currentTab.value === "s-curve") {
          nextTick(() => {
            renderChart();
          });
        }
      } catch (error) {
        console.error("Gagal memuat database projects.json:", error);
      }
    };

    // Fungsi khusus ganti tab navigasi biar ga merusak chart.js
    const changeTab = (tabName) => {
      currentTab.value = tabName;
      if (tabName === "s-curve") {
        nextTick(() => {
          renderChart();
        });
      }
    };

    // Autentikasi Login Handler
    const handleLogin = () => {
      if (loginForm.value.username && loginForm.value.password) {
        isLoggedIn.value = true;
        currentRole.value = loginForm.value.role;
        loggedInUserNip.value = loginForm.value.username;
      }
    };

    // Logout Handler
    const handleLogout = () => {
      isLoggedIn.value = false;
      loginForm.value.username = "";
      loginForm.value.password = "";
      currentTab.value = "dashboard";
      if (chartInstance) {
        chartInstance.destroy();
        chartInstance = null;
      }
    };

    // Form Update Progres Model
    const form = ref({
      idProyek: "",
      realisasiBaru: "",
      kendala: "Tidak ada kendala",
      fileName: "",
    });

    // Filter Pencarian Komparatif (Saringan Utama)
    const filteredProjects = computed(() => {
      return projects.value.filter((p) => {
        const matchSearch = p.nama
          .toLowerCase()
          .includes(searchQuery.value.toLowerCase());
        const matchKecamatan =
          filterKecamatan.value === "" || p.kecamatan === filterKecamatan.value;
        return matchSearch && matchKecamatan;
      });
    });

    // [BAGIAN PERBAIKAN]: Kalkulasi Rata-Rata Progres Otomatis Mengikuti Filter Wilayah
    const averageProgress = computed(() => {
      if (filteredProjects.value.length === 0) return 0;
      const sum = filteredProjects.value.reduce(
        (acc, p) => acc + p.realisasi,
        0
      );
      return Math.round(sum / filteredProjects.value.length);
    });

    // [BAGIAN PERBAIKAN]: Hitung Banyak Proyek yang Terlambat Mengikuti Filter Wilayah
    const delayedProjectsCount = computed(() => {
      return filteredProjects.value.filter((p) => p.realisasi < p.rencana)
        .length;
    });

    // Action Handlers
    const toggleAlerts = () => {
      showAlertDropdown.value = !showAlertDropdown.value;
    };

    const selectProject = (project) => {
      alert(
        `[DETEKSI KOORDINAT GEOTAGGING]\nPaket: ${project.nama}\nWilayah: Kec. ${project.kecamatan}\nRealisasi Fisik: ${project.realisasi}%\nStatus Kendala: ${project.kendala}`
      );
    };

    const triggerFileSelect = () => {
      fileInput.value.click();
    };

    const onFileUploaded = (e) => {
      if (e.target.files.length > 0) {
        form.value.fileName = e.target.files[0].name;
      }
    };

    const submitProgress = () => {
      const targetProj = projects.value.find(
        (p) => p.id === form.value.idProyek
      );
      if (targetProj) {
        targetProj.realisasi = form.value.realisasiBaru;
        targetProj.kendala = form.value.kendala;

        alert(
          `🔥 UPDATE SUKSES!\nProgres proyek "${targetProj.nama}" telah berhasil diubah menjadi ${form.value.realisasiBaru}% di database memori.`
        );

        form.value = {
          idProyek: "",
          realisasiBaru: "",
          kendala: "Tidak ada kendala",
          fileName: "",
        };
        currentTab.value = "dashboard";
      }
    };

    const exportReport = () => {
      alert(
        '📄 ENGINE PDF REPORT:\nBerhasil memproses dokumen "SIMPONI_Laporan_Fisik_2026.pdf" untuk diunduh sesuai template Dinas PUPR!'
      );
    };

    // Render Grafik S-Curve dengan Chart.js
    const renderChart = () => {
      const ctx = document.getElementById("sCurveChart");
      if (!ctx) return;

      if (chartInstance) chartInstance.destroy();

      chartInstance = new Chart(ctx.getContext("2d"), {
        type: "line",
        data: {
          labels: ["Minggu 1", "Minggu 2", "Minggu 3", "Minggu 4", "Minggu 5"],
          datasets: [
            {
              label: "Rencana Kerja Kontrak (%)",
              data: [10, 30, 55, 75, 100],
              borderColor: "#d97706",
              borderDash: [6, 4],
              backgroundColor: "transparent",
              tension: 0.2,
              borderWidth: 2,
            },
            {
              label: "Realisasi Fisik Lapangan (%)",
              data: [8, 25, 48, averageProgress.value, null],
              borderColor: "#1d4ed8",
              backgroundColor: "rgba(29, 78, 216, 0.04)",
              fill: true,
              tension: 0.2,
              borderWidth: 3,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "top",
              labels: { font: { size: 11, weight: "bold" } },
            },
          },
        },
      });
    };

    onMounted(() => {
      loadProjectData();
    });

    return {
      isLoggedIn,
      loggedInUserNip,
      loginForm,
      handleLogin,
      handleLogout,
      changeTab,
      currentTab,
      currentRole,
      searchQuery,
      filterKecamatan,
      showAlertDropdown,
      fileInput,
      projects,
      form,
      filteredProjects,
      averageProgress,
      delayedProjectsCount,
      toggleAlerts,
      selectProject,
      triggerFileSelect,
      onFileUploaded,
      submitProgress,
      exportReport,
    };
  },
}).mount("#app");
