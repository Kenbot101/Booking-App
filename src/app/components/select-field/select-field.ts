import { AfterViewInit, Component, EventEmitter, Output } from '@angular/core';
declare const M:any;
@Component({
  selector: 'app-select-field',
  imports: [],
  templateUrl: './select-field.html',
  styleUrl: './select-field.css'
})
export class SelectField implements AfterViewInit{
  public active_category:string = '';
  public selected_category:string = '';
  public selected_service:string = '';
  public category_service:any[] = [];
  public value:string = '';
  @Output() valueEmitter  = new EventEmitter<string>();
  public data:any= [
    {
      name:'The Island',
      service: [{name:'The Island (1 Hour)',price:100},{name:'The Island (2 Hour)',price:200},{name:'The Island (3 Hour)',price:300},{name:'The Island (Half Day)',price:400},{name:'The Island (Full Day)',price:500}]
    },
    {
      name:'The Shell',
      service: [{name:'The Shell (1 Hour)',price:100},{name:'The Shell (2 Hour)',price:200},{name:'The Shell (3 Hour)',price:300},{name:'The Shell (Half Day)',price:400},{name:'The Shell (Full Day)',price:500}]
    },
    {
      name:'Full Haus',
      service: [{name:'The Full Haus (1 Hour)',price:100},{name:'The Full Haus (2 Hour)',price:200},{name:'The Full Haus (3 Hour)',price:300},{name:'The Full Haus (Half Day)',price:400},{name:'The Full Haus (Full Day)',price:500}]
    },
    {
      name:'Podcast Studio',
      service: [{name:'The Podcast Studio (2 Hour)',price:100},{name:'The Podcast Studio (Half Day)',price:200},{name:'The Podcast Studio (Full Day)',price:300}]
    },
    {
      name:'Upstairs Workspace',
      service: [{name:'Upstairs Office',price:100}]
    }
  ]
  private dropdown_instance:any;
  ngAfterViewInit(): void {
    let elem = M.$(".dropdown-trigger");
    this.dropdown_instance = M.Dropdown.init(elem,{coverTrigger:false,offsetY:10,scaleOnX:1,closeOnClick:false})[0];
  }

   snapshotCategpory(name:string){
   this.active_category = name;
   let category = this.data.find((category:any) => category.name == name);
   this.category_service = category?.service;
  }

  selectService(name:string){
  this.selected_service = name;
  this.selected_category = this.active_category;
  this.dropdown_instance?.close();
  this.value = `${this.selected_category} / ${this.selected_service}`;
  this.valueEmitter.emit(this.value);
  }
}
