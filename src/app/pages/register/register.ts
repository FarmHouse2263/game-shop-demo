import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, doc, getDoc, setDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss']
})
export class Register {
  firestore = inject(Firestore);

  name = '';
  email = '';
  password = '';
  tel = '';
  address = '';

  async register() {
    if (!this.email || !this.password) {
      alert('กรุณากรอก email และ password');
      return;
    }

    const userDocRef = doc(this.firestore, 'users', this.email.toLowerCase());

    const userSnap = await getDoc(userDocRef);
    if (userSnap.exists()) {
      alert('อีเมลนี้ถูกใช้งานแล้ว');
      return;
    }

    await setDoc(userDocRef, {
      name: this.name,
      email: this.email,
      password: this.password,
      tel: this.tel,
      address: this.address,
      createdAt: new Date()
    });

    alert('✅ สมัครสมาชิกสำเร็จ!');
    this.name = this.email = this.password = this.tel = this.address = '';
  }
}
