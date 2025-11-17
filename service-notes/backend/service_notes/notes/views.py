from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Notes
from .serializers import NotesSerializer

# --- CRUD pour Notes ---
class NotesViewSet(viewsets.ModelViewSet):
    queryset = Notes.objects.all()
    serializer_class = NotesSerializer

# --- Endpoint pour retourner les classes (simulées) ---
@api_view(['GET'])
def classes_list(request):
    # Comme Notes n'a pas de champ classe_id, on simule pour le front
    classes = [
        {"id": 1, "nom": "Classe A"},
        {"id": 2, "nom": "Classe B"},
    ]
    return Response(classes)

# --- Endpoint pour retourner les matières ---
@api_view(['GET'])
def matieres_list(request):
    # récupérer toutes les matières uniques présentes dans Notes
    matieres = Notes.objects.values('matter_id').distinct()
    # générer des noms fictifs pour le front
    data = [{"id": m['matter_id'], "nom": f"Matière {m['matter_id']}"} for m in matieres]
    return Response(data)

# --- Endpoint pour retourner les élèves ---
@api_view(['GET'])
def eleves_list(request):
    matter_id = request.GET.get('matiere')  # facultatif, filtrer par matière
    notes = Notes.objects.all()
    if matter_id:
        notes = notes.filter(matter_id=matter_id)
    # récupérer les élèves uniques
    eleves = notes.values('inscription_id').distinct()
    # générer des noms fictifs pour le front
    data = [{"id": e['inscription_id'], "nom": f"Elève {e['inscription_id']}"} for e in eleves]
    return Response(data)
