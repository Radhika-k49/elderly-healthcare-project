import { Component, inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-applyforjob',
  standalone:true,
  imports: [RouterLink,FormsModule],
  templateUrl: './applyforjob.component.html',
  styleUrl: './applyforjob.component.css',
})
export class ApplyforjobComponent 
{
     name!:string;
     gender!:string;
     phone!:string;
     router = inject(Router);

     onSubmit()
     {
      console.log(
                  {
                    name :this.name,
                    gender :this.gender,
                    number :this.phone,
                  });
    
         this.router.navigate([''],{replaceUrl:true});
     }
}
