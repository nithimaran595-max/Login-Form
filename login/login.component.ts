import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
 user:any;
 pass:any;

 constructor(private route:Router)
 {

 }
  ngOnInit(): void {
      
  }
  login()
  {
    if(this.user=='nithin'&& this.pass=='1234')
    {
      alert("success");
      this.route.navigate(['dash']);
    }
    else
    {
      alert("failed");
    }
  }
}
