import { Component, OnInit } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-text-editor',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './text-editor.component.html',
  styleUrl: './text-editor.component.css'
})
export class TextEditorComponent implements OnInit {
  texto: string='';
  listaTextos: string[]=[];
  firstText: boolean=true;
  mostrar: string='';

  constructor() { }
  ngOnInit() {

  }

  appendText() {
    if(this.texto.length > 0) {
      this.listaTextos.push(this.texto);
      this.texto = '';
    } else
      return;
    this.mostrarLista();
  }

  mostrarLista() {
    this.mostrar = '';
      for(let i = 0; i < this.listaTextos.length; i++) {
        if(i==0)
           this.mostrar += this.listaTextos[i];
        else  
           this.mostrar += (' ' + this.listaTextos[i]);      }
  }

  undo(){
    if(this.listaTextos.length > 0) 
      this.listaTextos.pop();
    else
      return;
    this.mostrarLista();
  }

}
