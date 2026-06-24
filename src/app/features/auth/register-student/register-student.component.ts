import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register-student',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register-student.component.html',
  styleUrls: ['./register-student.component.scss']
})
export class RegisterStudentComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  registerForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  errorMessage = '';
  isLoading = false;

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      const { name, email, password } = this.registerForm.value;
      
      this.authService.registerStudent(email!, password!, name!).subscribe({
        next: () => {
          this.router.navigate(['/student']);
        },
        error: (err) => {
          this.isLoading = false;
          // Capture and display the actual Firebase error message for easier debugging
          this.errorMessage = 'حدث خطأ: ' + (err.message || 'يرجى المحاولة مرة أخرى.');
          console.error(err);
        }
      });
    }
  }
}
