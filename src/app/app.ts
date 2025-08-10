import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TextEditorComponent } from './components/text-editor.component/text-editor.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TextEditorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'textEditorTest';
}
