import { Component, signal } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  protected readonly title = signal('my-car');

userList: any[] = [];

selectedCountry = '';
filteredUserList: any[] = [];
showTable = false;

editIndex: number = -1;
isEditMode: boolean = false;

  countries = ['India', 'USA','France','Italy'];

  states: string[] = [];
  cities: string[] = [];
  selectedCities: any[] = [];

  registerForm = new FormGroup({
  name: new FormControl('', Validators.required),
  fatherName: new FormControl('', Validators.required),
  motherName: new FormControl('', Validators.required),
  phone: new FormControl('', [
    Validators.required,
    Validators.pattern('^[0-9]{10}$')
  ]),
  email: new FormControl('', [
    Validators.required,
    Validators.email
  ]),
  gender: new FormControl('', Validators.required),
  bloodGroup: new FormControl('', Validators.required),
  dateOfBirth: new FormControl('', Validators.required),
  address: new FormControl('', Validators.required),
  country: new FormControl('', Validators.required),
  state: new FormControl('', Validators.required),
  city: new FormControl('', Validators.required),
  pinCode: new FormControl()
});

  countryData: any = {

    India: {

      Uttarakhand: [
        { city: 'Dehradun', pincode: '248001' },
        { city: 'Haridwar', pincode: '249401' },
        { city: 'Haldwani', pincode: '263139' }
      ],

      Delhi: [
        { city: 'New Delhi', pincode: '110001' }
      ],

      UttarPradesh: [
        { city: 'Lucknow', pincode: '226001' },
        { city: 'Noida', pincode: '201301' }
      ]

    },

    Italy: {

  Rome: [
    { city: 'Rome', pincode: '00118' },
    { city: 'Fiumicino', pincode: '00054' },
    { city: 'Tivoli', pincode: '00019' }
  ],

  Milan: [
    { city: 'Milan', pincode: '20121' },
    { city: 'Monza', pincode: '20900' },
    { city: 'Sesto San Giovanni', pincode: '20099' }
  ]

},
    
    France: {

  Paris: [
    { city: 'Paris', pincode: '75001' },
    { city: 'Versailles', pincode: '78000' },
    { city: 'Boulogne', pincode: '92100' }
  ],

  Lyon: [
    { city: 'Lyon', pincode: '69001' },
    { city: 'Villeurbanne', pincode: '69100' },
    { city: 'Bron', pincode: '69500' }
  ]

},

    USA: {

      California: [
        { city: 'Los Angeles', pincode: '90001' },
        { city: 'San Diego', pincode: '92101' }
      ],

      Texas: [
        { city: 'Houston', pincode: '77001' },
        { city: 'Dallas', pincode: '75201' }
      ],

      Florida: [
        { city: 'Miami', pincode: '33101' },
        { city: 'Orlando', pincode: '32801' },
        { city: 'Tampa', pincode: '33601' },
        { city: 'Jacksonville', pincode: '32099' },
        { city: 'Tallahassee', pincode: '32301' }
  ],
   NewYork: [
    { city: 'New York City', pincode: '10001' },
    { city: 'Buffalo', pincode: '14201' },
    { city: 'Rochester', pincode: '14602' },
    { city: 'Albany', pincode: '12201' },
    { city: 'Syracuse', pincode: '13201' }
  ],

  Washington: [
    { city: 'Seattle', pincode: '98101' },
    { city: 'Spokane', pincode: '99201' },
    { city: 'Tacoma', pincode: '98401' },
    { city: 'Olympia', pincode: '98501' },
    { city: 'Bellevue', pincode: '98004' }
  ],

  Illinois: [
    { city: 'Chicago', pincode: '60601' },
    { city: 'Aurora', pincode: '60502' },
    { city: 'Naperville', pincode: '60540' },
    { city: 'Joliet', pincode: '60431' },
    { city: 'Rockford', pincode: '61101' }
  ],

  Nevada: [
    { city: 'Las Vegas', pincode: '88901' },
    { city: 'Henderson', pincode: '89002' },
    { city: 'Reno', pincode: '89501' },
    { city: 'Sparks', pincode: '89431' },
    { city: 'Carson City', pincode: '89701' }
  ]

    }

  };

  onCountryChange(event: any) {

    const country = event.target.value;

    this.states = Object.keys(this.countryData[country] || {});

    this.cities = [];

    this.registerForm.patchValue({
      country: country,
      state: '',
      city: '',
      pinCode: ''
    });

  }

  onStateChange(event: any) {

    const state = event.target.value;

    const country = this.registerForm.get('country')?.value;

    this.selectedCities =
      this.countryData[country as string]?.[state] || [];

    this.cities = this.selectedCities.map(
      (item: any) => item.city
    );

    this.registerForm.patchValue({
      state: state,
      city: '',
      pinCode: ''
    });

  }

  onCityChange(event: any) {

    const city = event.target.value;

    const cityData = this.selectedCities.find(
      (item: any) => item.city === city
    );

    if (cityData) {

      this.registerForm.patchValue({
        city: city,
        pinCode: cityData.pincode
      });

    }

  }

  saveData() {

  const message = this.isEditMode
    ? 'Do you want to update this record?'
    : 'Do you want to save this record?';

  if (!confirm(message)) {
    return;
  }
  console.log('FORM DATA:', this.registerForm.value);

  if (this.registerForm.invalid) {

    Object.keys(this.registerForm.controls).forEach(key => {

      const control = this.registerForm.get(key);

      if (control?.invalid) {
        console.log('❌ Invalid Field:', key);
        console.log('Value:', control.value);
      }

    });

    alert('Please fill all required fields');
    return;
  }

  const userData = this.registerForm.value;

  if (this.isEditMode) {

    this.userList[this.editIndex] = {
      ...userData
    };

    alert('Data Updated Successfully');
    

    this.isEditMode = false;
    this.editIndex = -1;

  } else {

    this.userList.push({
      ...userData
    });

    alert('Data Saved Successfully');

  }

  console.table(this.userList);
  this.filteredUserList = [...this.userList];


  this.registerForm.reset();

  this.states = [];
  this.cities = [];
}

  deleteAllData() {

  if (confirm('Delete all records?')) {

    this.userList = [];

    this.filteredUserList = [];

    console.log('All Data Deleted');

    alert('All Data Deleted');

  }

}

  viewData() {

  this.showTable = true;

  this.filteredUserList = [...this.userList];

  console.table(this.userList);

}
  deleteUser(index: number) {

  this.userList.splice(index, 1);

  this.filteredUserList = [...this.userList];

  console.table(this.userList);

  alert('Record Deleted Successfully');

}

editUser(index: number) {

  const user = this.userList[index];

  this.registerForm.patchValue({
    name: user.name,
    fatherName: user.fatherName,
    motherName: user.motherName,
    phone: user.phone,
    email: user.email,
    gender: user.gender,
    bloodGroup: user.bloodGroup,
    dateOfBirth: user.dateOfBirth,
    address: user.address,
    country: user.country,
    state: user.state,
    city: user.city,
    pinCode: user.pinCode
  });

  this.editIndex = index;
  this.isEditMode = true;
  this.states = Object.keys(
  this.countryData[user.country] || {}
);

this.selectedCities =
  this.countryData[user.country]?.[user.state] || [];

this.cities = this.selectedCities.map(
  (item: any) => item.city
);

}


ngOnInit() {
  this.filteredUserList = this.userList;
}

filterByCountry() {
  if (this.selectedCountry === '') {
    this.filteredUserList = this.userList;
  } else {
    this.filteredUserList = this.userList.filter(
      user => user.country === this.selectedCountry
    );
  }
}

}