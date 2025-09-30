import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, EventEmitter, inject, OnInit, Output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
declare const M: any;
@Component({
  selector: 'app-date-field',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './date-field.html',
  styleUrl: './date-field.css'
})
export class DateField implements OnInit, AfterViewInit {
  private fb = inject(FormBuilder);
  public dateForm: any = this.fb.group({
    month: '',
    year: ''
  });
  private today = new Date();
  public current_month: number = 0;
  public current_year: number = 0;
  public current_date:number = 0;
  public days: any[] = [...Array(42).keys()].map((value: number, index: number) => { return { id: index, date: 0, month:0,year:0 } })
  private months: any[] = [
    { id: 0, name: 'January', days: 31 },
    { id: 1, name: 'February', days: 28 },
    { id: 2, name: 'March', days: 31 },
    { id: 3, name: 'April', days: 30 },
    { id: 4, name: 'May', days: 31 },
    { id: 5, name: 'June', days: 30 },
    { id: 6, name: 'July', days: 31 },
    { id: 7, name: 'August', days: 31 },
    { id: 8, name: 'September', days: 30 },
    { id: 9, name: 'October', days: 31 },
    { id: 10, name: 'November', days: 30 },
    { id: 11, name: 'December', days: 31 },
  ]
  public week_days: string[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  public schedule_date_title:string = '';
  public appointment:any = {date:0,month:0,year:0};
  public time_schedules:string[] = [
    '9:00 AM - 10:00 AM','9:30 AM - 10:30 AM',
    '10:00 AM - 11:00 AM','10:30 AM - 11:30 AM',
    '11:00 AM - 12:00 PM','11:30 AM - 12:30 PM',
    '12:00 PM - 1:00 PM','12:30 PM - 1:30 PM',
    '1:00 PM - 2:00 PM','1:30 PM - 2:30 PM',
    '2:00 PM - 3:00 PM','2:30 PM - 3:30 PM',
    '3:00 PM - 4:00 PM','3:30 PM - 4:30 PM',
    '4:00 PM - 5:00 PM'
  ]
  public rendered_months: any[] = [];
  public show_time_schedule = signal(false);
  private month_select_instance:any;
  
  @Output() scrollDownEmitter = new EventEmitter();
  @Output() dateEmitter = new EventEmitter<string>();

  ngOnInit(): void {
    this.current_date = this.today.getDate();
    this.current_month = this.today.getMonth();
    this.current_year = this.today.getFullYear();
    this.rendered_months = this.months.slice(this.current_month, this.months.length);
    // this.generateDays(this.current_month);
    this.onMonthChange();
    this.onYearChange();
  }

  ngAfterViewInit(): void {
    // this.dateForm.get('month')?.setValue(this.current_month);
    this.dateForm.get('year')?.setValue(this.current_year);
    setTimeout(()=>{
      // this.initMonthSelect();
      this.initYearSelect();
    },20);
   
  }
  initYearSelect(){
    let elem2 = M.$("#year-select");
    M.Select.init(elem2, { wrapperCls: '', dropdownCls: 'rounded-1', dropdownOptions: { coverTrigger: false, scaleOnX: 1, offsetY: 10 } });
  }
  initMonthSelect(){
    let elem = M.$("#month-select");
    this.month_select_instance = M.Select.init(elem, { wrapperCls: '', dropdownCls: 'rounded-1', dropdownOptions: { coverTrigger: false, scaleOnX: 1, offsetY: 10 } })[0];
  }

  generateDays(month: number) {
    const year = this.dateForm.get('year').value;
    const date = new Date(`${month+1}-01-${year}`);
    const week_day = date.getDay();
    let start_idx = week_day > 0 ? week_day - 1 : 6;
    let end_idx = start_idx
    let day = 1;
    let current_month_days = this.months[month]?.days;
    while (day <= current_month_days) {
      this.days[end_idx].date = day;
      this.days[end_idx].month = month;
      this.days[end_idx].year = year;
      end_idx++
      day++;
    }
    // Next Month
    let next_month = month < 11 ? month + 1 : 0;
    let next_year = next_month == 0 ? Number(year) + 1 : year;
    day = 1;
    while(end_idx < this.days.length){
      this.days[end_idx].date = day;
      this.days[end_idx].month = next_month;
      this.days[end_idx].year = next_year;
      end_idx++;
      day++;
    }
    // // Prev Month
    let prev_month = month > 0 ? month - 1 : 11;
    let prev_year = prev_month == 11 ? Number(year) - 1 : year;
    day = this.months[prev_month]?.days;
    while(start_idx > 0){
      start_idx--;
      this.days[start_idx].date = day;
      this.days[start_idx].month = prev_month;
      this.days[start_idx].year = prev_year;
      day--;
    }
  }

  onMonthChange() {
    this.dateForm.get('month')?.valueChanges.subscribe((value: string) => {
      this.generateDays(Number(value));
    });
  }

  onYearChange() {
    this.dateForm.get('year')?.valueChanges.subscribe((value: string) => {
      if(this.current_year != Number(value)){
        this.month_select_instance?.destroy();
        this.dateForm.get('month')?.setValue(0);
        this.rendered_months = this.months.slice(0,3);
        // this.generateDays(0);
        this.show_time_schedule.set(false);
        setTimeout(()=>{
          this.initMonthSelect();
        },20);
      }
      else{
        this.month_select_instance?.destroy();
        this.dateForm.get('month')?.setValue(this.current_month);
        this.rendered_months = this.months.slice(this.current_month, this.months.length);
        // this.generateDays(this.current_month);
        this.show_time_schedule.set(false);
        setTimeout(()=>{
          this.initMonthSelect();
        },20);
      }
    });
  }
  
  monthAsString(month:number){
    return this.months[Number(month)]?.name;
  }

  generateTime(date:number, month:number, year:number){
    if((date > this.current_date) || (month > this.current_month) || (year > this.current_year)){
    this.appointment = {date:date,month:month,year:year};
    this.schedule_date_title = `${this.monthAsString(month)} ${date}, ${year} - 9:00 AM`;
    this.show_time_schedule.set(true);
    this.scrollDownEmitter.emit();
    this.dateEmitter.emit(this.schedule_date_title);
    }
  }

}
