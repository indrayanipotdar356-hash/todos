import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Itodo } from './model/todo';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {}
   edit_id !:string
  @ViewChild('title') title!: ElementRef;
  @ViewChild('imgUrl') imgUrl!: ElementRef;
  @ViewChild('content') content!: ElementRef;

  isInEditMode: boolean = false;

  todoArray: Array<Itodo> = [
    {
       id:'1',
      title: 'food 1',
      content: 'This one is one of  the best food',
      imgUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      id: '2',
      title: 'food 2',
      content: 'you have to try this food ',
      imgUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      id: '3',
      title: 'food3',
      content: 'This one is one of  the best food',
      imgUrl: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D'
    }
  ];

 
  onAdd() {
    let title = this.title.nativeElement.value;
    let imgUrl = this.imgUrl.nativeElement.value;
    let content = this.content.nativeElement.value;
     
   
    let newtodo: Itodo = {
      id: Date.now().toString(),
      title: title,
      imgUrl: imgUrl,
      content: content
    };

    this.todoArray.push(newtodo);
        
  

  
    this.title.nativeElement.value = "";
    this.imgUrl.nativeElement.value = "";
    this.content.nativeElement.value = "";

          
  }
  trackById(index: number, item: Itodo) {
    return item.id;
  }


  onRemove(index:number){

    this.todoArray.splice(index,1)
  }


  onedit(td:Itodo){

    this.title.nativeElement.value =td.title;
   this.imgUrl.nativeElement.value =td.imgUrl;
   this.content.nativeElement.value = td.content;
     
    
 this.isInEditMode = true;
  this.edit_id = td.id;


 }




onupdate() {
  let title = this.title.nativeElement.value;
  let imgUrl = this.imgUrl.nativeElement.value;
  let content = this.content.nativeElement.value;

  let todo = this.todoArray.find(t => t.id === this.edit_id);

  if (todo) {  
    todo.title = title;
    todo.imgUrl = imgUrl;
    todo.content = content;
  }

  this.isInEditMode = false;

  this.title.nativeElement.value = "";
  this.imgUrl.nativeElement.value = "";
  this.content.nativeElement.value = "";
}






  
}
