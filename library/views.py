from rest_framework import viewsets, status # type: ignore
from rest_framework.response import Response # type: ignore
from .models import Author, Book, Member, Borrowing
from .serializers import AuthorSerializer, BookSerializer, MemberSerializer, BorrowingSerializer # type: ignore

class AuthorViewSet(viewsets.ModelViewSet):
    """
    API endpoint for Author CRUD operations
    """
    queryset = Author.objects.all()
    serializer_class = AuthorSerializer

class BookViewSet(viewsets.ModelViewSet):
    """
    API endpoint for Book CRUD operations
    """
    queryset = Book.objects.all()
    serializer_class = BookSerializer

class MemberViewSet(viewsets.ModelViewSet):
    """
    API endpoint for Member CRUD operations
    """
    queryset = Member.objects.all()
    serializer_class = MemberSerializer

class BorrowingViewSet(viewsets.ModelViewSet):
    """
    API endpoint for Borrowing CRUD operations
    """
    queryset = Borrowing.objects.all()
    serializer_class = BorrowingSerializer