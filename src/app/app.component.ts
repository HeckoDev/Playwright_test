import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'demo-playwright';

  // Compteur
  counter = 0;

  // Formulaire
  formData = {
    name: '',
    email: '',
    message: '',
  };
  submitMessage = '';

  // Liste de tâches
  tasks: string[] = [];
  newTask = '';

  // Méthodes du compteur
  increment() {
    this.counter++;
  }

  decrement() {
    this.counter--;
  }

  reset() {
    this.counter = 0;
  }

  // Méthodes du formulaire
  onSubmit() {
    if (this.formData.name && this.formData.email && this.formData.message) {
      this.submitMessage = `Merci ${this.formData.name}, votre message a été envoyé !`;
      setTimeout(() => {
        this.submitMessage = '';
        this.formData = { name: '', email: '', message: '' };
      }, 3000);
    }
  }

  // Méthodes de la liste de tâches
  addTask() {
    if (this.newTask.trim()) {
      this.tasks.push(this.newTask.trim());
      this.newTask = '';
    }
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }
}
