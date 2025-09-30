import { Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { SelectField } from '../components/select-field/select-field';
import { FormBuilder, Validators } from '@angular/forms';
import { DateField } from '../components/date-field/date-field';

@Component({
  selector: 'app-booking',
  imports: [SelectField,DateField],
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class Booking {
  public section = signal(0);
  @ViewChild('parentContainer') parentContent!:ElementRef;
  private fb:FormBuilder = inject(FormBuilder);
  public serviceForm = this.fb.group({
    service:['',[Validators.required]],
    date:['',[Validators.required]],
  });
  
  nextSection(){
    let section = this.section();
    if(section == 0 && this.serviceForm.get('service')?.invalid){
      return;
    }
    else if(section == 1 && this.serviceForm.get('date')?.invalid){
      return;
    }
    section++;
    this.section.set(section);
  }

  prevSection(){
    let section = this.section();
    section--;
    this.section.set(section);
  }

  setService(value:any){
    this.serviceForm.get('service')?.setValue(value);
  }
  setDate(value:any){
    this.serviceForm.get('date')?.setValue(value);
  }

  scrollToBottom(){
     setTimeout(() => {
      let container = this.parentContent.nativeElement;
      container.scrollTo({
        left: 0,
        top: container.scrollHeight,
        behavior: 'smooth',
      });
    }, 200);
  }

  get serviceTruncate(){
    let value = this.serviceForm.get('service')?.value;
    return value?.split(' / ')[0];
  }

 
}


