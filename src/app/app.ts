import { Component, ElementRef, signal, ViewChild  } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { HeaderComponent } from "./header/header";
import { CommonModule, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { AnnouncementBarComponent } from './announcement-bar/announcement-bar';

interface Message {
  from: 'user' | 'bot';
  text?: string;
  image?: string;
  time: Date;
}
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Footer, HeaderComponent, CommonModule, FormsModule, RouterOutlet, HeaderComponent, AnnouncementBarComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
showAuthModal: any;
quick(q: string) {
  // push the user message immediately (so UI shows the clicked chip as a user msg)
  const userMsg: Message = { from: 'user', text: q, time: new Date() };
  this.messages.push(userMsg);
  this.scrollToBottom();

  // show typing indicator and produce a bot reply after a short delay
  this.typing = true;
  setTimeout(() => {
    this.typing = false;
    const reply = this.generateBotReply(q || '');
    this.messages.push({ from: 'bot', text: reply, time: new Date() });
    this.scrollToBottom();
  }, 600); // 600ms mimic typing
}

  protected readonly title = signal('petoria');
  showPopup = false;
  currentAnimal = '';

  // --- Chatbot variables ---
  visible = false;
  input = '';
  typing = false;
  messages: Message[] = [];
  quickActions = ['Adopt a dog', 'Adopt a cat', 'Pet care tips', 'Show calm pets'];

  @ViewChild('messagesContainer') messagesContainer!: ElementRef<HTMLDivElement>;

  // ---- Toggle Chat Window ----
  toggle() {
    this.visible = !this.visible;
    setTimeout(() => this.scrollToBottom(), 50);
  }

  // ---- Clear Chat History ----
  clearHistory() {
    this.messages = [];
  }

  // ---- Send Message ----
  send() {
    if (!this.input.trim()) return;

    const msg: Message = { from: 'user', text: this.input.trim(), time: new Date() };
    this.messages.push(msg);
    this.input = '';
    this.scrollToBottom();

    this.typing = true;

    setTimeout(() => {
      this.typing = false;
      const reply = this.generateBotReply(msg.text!);
      this.messages.push({ from: 'bot', text: reply, time: new Date() });
      this.scrollToBottom();
    }, 1000);
  }

  // ---- Bot reply logic ----
  generateBotReply(text: string): string {
    const lower = text.toLowerCase();
    if (lower.includes('dog')) return '🐶 Here are some dogs available for adoption!';
    if (lower.includes('cat')) return '🐱 Cats are adorable! Want to see some calm ones?';
    if (lower.includes('pet care')) return '🩺 Always ensure vaccinations and regular vet visits!';
    if (lower.includes('calm')) return '🐾 These calm pets are waiting for you!';
    return "I'm here to help you find your perfect companion ❤️";
  }

  // ---- Scroll to bottom ----
  private scrollToBottom() {
    if (this.messagesContainer) {
      setTimeout(() => {
        this.messagesContainer.nativeElement.scrollTop = this.messagesContainer.nativeElement.scrollHeight;
      }, 100);
    }
  }

  // ---- From chatbot image click ----
  openPetFromChat(image: string) {
    this.currentAnimal = image;
    this.showPopup = true;
    setTimeout(() => (this.showPopup = false), 3000);
  }
}
