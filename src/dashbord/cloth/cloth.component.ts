import { Component, OnInit } from '@angular/core';
import { EcomService } from '../../app/shered/service/ecom.service';
import { ClothService } from '../../app/shered/service/cloth.service';

@Component({
  selector: 'app-cloth',
  imports: [],
  templateUrl: './cloth.component.html',
  styleUrl: './cloth.component.scss'
})
export class ClothComponent implements OnInit {

  products: any[] = [];

  constructor(private swopnil  : EcomService ){}




  ngOnInit(): void {
     this.getEcom()
    
  }

  // getEcom(){
  //   this.ecomserv.getAllEcom().subscribe({
  //     next : data =>{
        
  //       this.products = data
  //       console.log(this.products);
        
        

  //     },
  //     error : err =>{
  //       console.log(err);
        
  //     }
  //   })
  // }
  
  getEcom(){
    this.swopnil.getAllEcom().subscribe({
      next : data =>{
        this.products = data

      },error : err =>{
        console.log(err);
        
      }
    })

  }
  

  addToCart(){

  }


}
