import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {


productForm!: FormGroup;
  value = "product form"

  // id?: number =100;
  // name: string = "Bangladesh";
  // price: number = 5;
  // category: string = 'Dafult';
  // image: string = 'https://t3.ftcdn.net/jpg/02/57/16/84/360_F_257168460_AwhicdEIavp7bdCbHXyTaBTHnBoBcZad.jpg';
  // // all:any =[];

  // changeValue() {
  //   this.value ="product -form change"
  //     this.id = 200;
  //   this.name = "Pakistan";
  //   this.price = 200;
  //   this.category = 'Cat';
  //   this.image = 'https://t3.ftcdn.net/jpg/02/57/16/84/360_F_257168460_AwhicdEIavp7bdCbHXyTaBTHnBoBcZad.jpg';
  // }














  // getData() {
  //   this.price = 5;

  }

