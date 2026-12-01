import { Component, inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-booking',
  imports: [RouterLink,FormsModule],
  standalone:true,
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css',
})
export class BookingComponent 
{
     userName!:string;
     userGender!:string;
     requiredService!:string;
     location!:string;

     router = inject(Router);

      onSubmit()
     {
      console.log(
                  {
                    userName :this.userName,
                    userGender :this.userGender,
                    requiredService:this.requiredService,
                    location :this.location 
                  });
    
         this.router.navigate([''],{replaceUrl:true});
     }
}

