from drf_spectacular.utils import extend_schema
from rest_framework import mixins, permissions, status, viewsets
from rest_framework.authtoken.models import Token
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.decorators import api_view, permission_classes
from rest_framework.filters import SearchFilter
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle

from .models import (
    Agenda,
    Berita,
    BeritaGambar,
    Galeri,
    Layanan,
    Pengurus,
    PesanMasuk,
    Profil,
    TautanTerkait,
)
from .serializers import (
    AgendaSerializer,
    BeritaGambarSerializer,
    BeritaSerializer,
    GaleriSerializer,
    LayananSerializer,
    PengurusSerializer,
    PesanMasukSerializer,
    ProfilSerializer,
    TautanTerkaitSerializer,
)


class BeritaPagination(PageNumberPagination):
    page_size = 6
    page_size_query_param = "page_size"
    max_page_size = 50


class PesanKontakThrottle(AnonRateThrottle):
    scope = "pesan_kontak"


class PesanMasukPermission(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method == "POST":
            return True
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)


class ProfilViewSet(viewsets.ModelViewSet):
    queryset = Profil.objects.all()
    serializer_class = ProfilSerializer


class PengurusViewSet(viewsets.ModelViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer


class LayananViewSet(viewsets.ModelViewSet):
    queryset = Layanan.objects.all()
    serializer_class = LayananSerializer
    lookup_field = "slug"


class BeritaViewSet(viewsets.ModelViewSet):
    serializer_class = BeritaSerializer
    lookup_field = "slug"
    pagination_class = BeritaPagination
    filter_backends = [SearchFilter]
    search_fields = ["judul", "ringkasan", "isi"]

    def get_queryset(self):
        if self.request.user and self.request.user.is_authenticated and self.request.user.is_staff:
            return Berita.objects.all()
        return Berita.objects.terbit()


# --- KHUSUS KELOLA (STAF) ---
class KelolaBeritaViewSet(viewsets.ModelViewSet):
    """CRUD lengkap berita termasuk draf, khusus staf."""
    queryset = Berita.objects.all().order_by("-tanggal_terbit")
    serializer_class = BeritaSerializer
    lookup_field = "slug"
    permission_classes = [permissions.IsAdminUser]


class KelolaPesanViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    """Daftar pesan masuk & tandai sudah dibaca (tidak bisa POST dari sini)."""
    queryset = PesanMasuk.objects.all().order_by("-id")
    serializer_class = PesanMasukSerializer
    permission_classes = [permissions.IsAdminUser]


class BeritaGambarViewSet(viewsets.ModelViewSet):
    queryset = BeritaGambar.objects.all()
    serializer_class = BeritaGambarSerializer


class AgendaViewSet(viewsets.ModelViewSet):
    queryset = Agenda.objects.all()
    serializer_class = AgendaSerializer


class PesanMasukViewSet(viewsets.ModelViewSet):
    queryset = PesanMasuk.objects.all()
    serializer_class = PesanMasukSerializer
    permission_classes = [PesanMasukPermission]

    def get_throttles(self):
        if self.action == "create":
            return [PesanKontakThrottle()]
        return super().get_throttles()


class TautanTerkaitViewSet(viewsets.ModelViewSet):
    queryset = TautanTerkait.objects.all()
    serializer_class = TautanTerkaitSerializer


class GaleriViewSet(viewsets.ModelViewSet):
    queryset = Galeri.objects.all()
    serializer_class = GaleriSerializer


class CustomAuthToken(ObtainAuthToken):
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data["user"]
        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {
                "token": token.key,
                "username": user.username,
                "is_staff": user.is_staff,
            }
        )


@extend_schema(request=None, responses={200: dict})
@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
def logout_view(request):
    Token.objects.filter(user=request.user).delete()
    return Response({"detail": "Berhasil logout."}, status=status.HTTP_200_OK)
