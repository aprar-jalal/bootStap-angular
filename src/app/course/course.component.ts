import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-course',
  imports: [CommonModule],
  templateUrl: './course.component.html',
  styleUrl: './course.component.css'
})
export class CourseComponent {
    ShowImportent:boolean=true;
    isButtonClicked: boolean = false;
    ShowHide(){
     this.ShowImportent=!this.ShowImportent;
     this.isButtonClicked=!this.isButtonClicked;
    }

    ShowAlert(){
      alert('this is alert message');
    }


}
