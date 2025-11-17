from django.db import models

# Create your models here.
class Notes(models.Model):
    inscription_id=models.IntegerField()
    teacher_id=models.IntegerField()
    matter_id=models.IntegerField()

    sequence1=models.FloatField(null=True,blank=True)
    sequence2=models.FloatField(null=True,blank=True)
    sequence3=models.FloatField(null=True,blank=True)
    sequence4=models.FloatField(null=True,blank=True)
    sequence5=models.FloatField(null=True,blank=True)
    sequence6=models.FloatField(null=True,blank=True)

    Trimestre1=models.FloatField(null=True,blank=True)
    Trimestre2=models.FloatField(null=True,blank=True)
    Trimestre3=models.FloatField(null=True,blank=True)

    created_at=models.DateTimeField(auto_now_add=True)
    updated_at=models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Note{self.id}-Inscription {self.inscription_id}"