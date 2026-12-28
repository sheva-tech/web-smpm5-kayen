from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    AgendaViewSet,
    BeritaGambarViewSet,
    BeritaViewSet,
    CustomAuthToken,
    GaleriViewSet,
    KelolaBeritaViewSet,
    KelolaPesanViewSet,
    LayananViewSet,
    PengurusViewSet,
    PesanMasukViewSet,
    ProfilViewSet,
    TautanTerkaitViewSet,
    logout_view,
)

router = DefaultRouter()
router.register("profil", ProfilViewSet, basename="profil")
router.register("pengurus", PengurusViewSet, basename="pengurus")
router.register("layanan", LayananViewSet, basename="layanan")
router.register("berita", BeritaViewSet, basename="berita")
router.register("agenda", AgendaViewSet, basename="agenda")
router.register("pesan", PesanMasukViewSet, basename="pesan")
router.register("tautan", TautanTerkaitViewSet, basename="tautan")
router.register(r"berita-gambar", BeritaGambarViewSet, basename="berita-gambar")
router.register(r"galeri", GaleriViewSet, basename="galeri")

# Endpoint khusus kelola (staf)
router.register(r"kelola/berita", KelolaBeritaViewSet, basename="kelola-berita")
router.register(r"kelola/pesan", KelolaPesanViewSet, basename="kelola-pesan")


urlpatterns = [
    path("", include(router.urls)),
    path("auth/login/", CustomAuthToken.as_view(), name="api-login"),
    path("auth/token/", CustomAuthToken.as_view(), name="api-token"),
    path("auth/logout/", logout_view, name="api-logout"),
]
