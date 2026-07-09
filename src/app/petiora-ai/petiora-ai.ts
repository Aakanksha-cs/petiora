import { Component, ElementRef, ViewChild } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ChatItem {
  from: 'user' | 'bot';
  text?: string;
  imageUrl?: string;
}

@Component({
  selector: 'app-petiora-ai',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './petiora-ai.html',
  styleUrls: ['./petiora-ai.css']
})
export class PetioraAiComponent {

  @ViewChild('chatMessages') private chatContainer!: ElementRef;

  message = '';
  selectedFile?: File;
  previewSrc: string | ArrayBuffer | null = null;
  chat: ChatItem[] = [];
  botTyping = false;

  constructor(private http: HttpClient) {}

  // 📷 image select
  onFileChange(e: any) {
    const f = e.target.files?.[0];
    if (!f) return;

    this.selectedFile = f;

    const reader = new FileReader();
    reader.onload = () => this.previewSrc = reader.result;
    reader.readAsDataURL(f);
  }

  // ☁️ UPLOAD IMAGE → GET PUBLIC URL (REQUIRED FOR AI VISION)
  private uploadImage(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);

    // 🔴 REPLACE THESE 2 VALUES ONLY
    formData.append('upload_preset', 'petiora_unsigned');
    formData.append('cloud_name', 'ddyxouapv');

    return this.http
      .post<any>(
        'https://api.cloudinary.com/v1_1/ddyxouapv/image/upload',
        formData

      )
      .toPromise()
      .then(res => res.secure_url);
  }

  // 📩 send message (TEXT + IMAGE ANALYSIS)
  async send() {
    if (!this.message && !this.selectedFile) return;

    // 👤 show user message
    this.chat.push({
      from: 'user',
      text: this.message,
      imageUrl: this.previewSrc as string || undefined
    });

    this.botTyping = true;
    this.scrollToBottom();

    let imageUrl: string | null = null;

    // 🔥 upload image first (VERY IMPORTANT)
    if (this.selectedFile) {
      imageUrl = await this.uploadImage(this.selectedFile);
    }

    const payload = {
      userMessage: this.message,
      imageUrl: imageUrl // ✅ PUBLIC IMAGE URL
    };

    console.log('📤 Payload sent:', payload);

    // reset UI
    this.message = '';
    this.previewSrc = null;
    this.selectedFile = undefined;

    this.http.post<any>('http://localhost:8080/api/petiora-ai/chat', payload)
      .subscribe({
        next: (res) => {
          this.botTyping = false;
          this.chat.push({
            from: 'bot',
            text: res?.botReply || 'No reply from AI 🤖'
          });
          this.scrollToBottom();
        },
        error: (err) => {
          this.botTyping = false;
          this.chat.push({
            from: 'bot',
            text: err?.error?.message || 'Server not responding 😿'
          });
          this.scrollToBottom();
        }
      });
  }

  // ⬇️ auto scroll
  scrollToBottom() {
    setTimeout(() => {
      if (this.chatContainer) {
        this.chatContainer.nativeElement.scrollTop =
          this.chatContainer.nativeElement.scrollHeight;
      }
    }, 100);
  }
}
