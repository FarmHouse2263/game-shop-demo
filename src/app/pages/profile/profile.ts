import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, doc, getDoc, setDoc, deleteDoc } from '@angular/fire/firestore';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class Profile implements OnInit {
  firestore = inject(Firestore);
  http = inject(HttpClient);
  router = inject(Router);

  user: any = {};
  profileUrl: string | null = null;
  selectedFile: File | null = null;

  ngOnInit() {
    const stored = sessionStorage.getItem('user');
    if (stored) {
      this.user = JSON.parse(stored);

      if (this.user.profileFilename) {
        // ✅ ตรวจสอบให้แน่ใจว่ามี ":" หลัง IP ด้วย
        this.profileUrl = `http://202.28.34.203:30000/upload/${this.user.profileFilename}`;
      }
    }
  }

  goBack() {
    window.history.back(); // ✅ ปุ่มย้อนกลับ
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    this.selectedFile = file;
    this.profileUrl = URL.createObjectURL(file);
  }

  async saveProfile() {
    if (!this.user.email) {
      alert('ไม่พบข้อมูลผู้ใช้');
      return;
    }

    const oldEmail = JSON.parse(sessionStorage.getItem('user') || '{}').email;
    let uploadedFileName = this.user.profileFilename || '';

    // 📤 Upload file ถ้ามีการเปลี่ยนรูป
    if (this.selectedFile) {
      try {
        const formData = new FormData();
        formData.append('file', this.selectedFile);

        const uploadUrl = 'http://202.28.34.203:30000/upload';
        const res: any = await this.http.post(uploadUrl, formData).toPromise();
        uploadedFileName = res.filename || uploadedFileName;
      } catch (err) {
        console.error('❌ Upload error:', err);
        alert('❌ ไม่สามารถอัปโหลดรูปได้');
      }
    }

    try {
      // ⚙️ ถ้าเปลี่ยนอีเมล
      if (oldEmail !== this.user.email.toLowerCase()) {
        const oldRef = doc(this.firestore, 'users', oldEmail.toLowerCase());
        const newRef = doc(this.firestore, 'users', this.user.email.toLowerCase());

        const oldSnap = await getDoc(oldRef);
        if (oldSnap.exists()) {
          const newData = { ...oldSnap.data(), email: this.user.email.toLowerCase() };
          await setDoc(newRef, newData);
          await deleteDoc(oldRef);
        }
      }

      // 🔄 อัปเดต Firestore
      const userRef = doc(this.firestore, 'users', this.user.email.toLowerCase());
      await setDoc(
        userRef,
        {
          name: this.user.name,
          tel: this.user.tel,
          address: this.user.address,
          email: this.user.email,
          profileFilename: uploadedFileName,
          updatedAt: new Date(),
        },
        { merge: true }
      );

      // อัปเดต sessionStorage
      this.user.profileFilename = uploadedFileName;
      sessionStorage.setItem('user', JSON.stringify(this.user));

      alert('✅ บันทึกข้อมูลสำเร็จ!');
      this.router.navigate(['/dashboarduser']);
    } catch (err) {
      console.error(err);
      alert('❌ บันทึกข้อมูลไม่สำเร็จ');
    }
  }
}
