import { Component } from '@angular/core';
import { Product } from 'src/app/models/models';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent {
  // interpolation
title = "Product List " ;
count=0;
totalTK= 0;


  

products: Product[] = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 2999,
      category: 'Electronics',
      image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?cs=srgb&dl=pexels-pixabay-356056.jpg&fm=jpg'
      // color: "background-color:blue"
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: 4999,
      category: 'Wearables',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'
    },
    {
      id: 3,
      name: 'Gaming Mouse',
      price: 1499,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167'
    },
    {
      id: 4,
      name: 'Bluetooth Speaker',
      price: 2599,
      category: 'Audio',
      image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b'
    },
     {
      id: 5,
      name: 'Bluetooth Speaker',
      price: 2599,
      category: 'Audio',
      image: 'https://images.unsplash.com/photo-1519183071298-a2962be96c83'
    }
  ];


printData(){
 console.log("Hello, product addes Successfully");
 alert("Hello, product addes Successfully");
}

addToCart(pro: Product){
 console.log("Hello,"+ pro.name+" product addes Successfully");
 alert("Hello, "+ pro.name+" " + pro.price + "product addes Successfully");
//  this.printData;
this.count++;
this.totalTK += pro.price;

}

}
