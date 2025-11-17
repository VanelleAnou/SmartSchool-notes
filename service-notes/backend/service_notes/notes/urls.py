from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import NotesViewSet, classes_list, matieres_list, eleves_list

# Router pour Notes CRUD
router = DefaultRouter()
router.register(r'notes', NotesViewSet)

# Routes de l'app
urlpatterns = [
    path('', include(router.urls)),       # CRUD Notes
    path('classes/', classes_list),       # /api/classes/
    path('matieres/', matieres_list),     # /api/matieres/
    path('eleves/', eleves_list),         # /api/eleves/
]
