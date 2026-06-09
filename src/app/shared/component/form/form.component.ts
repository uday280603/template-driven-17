import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss'],
})
export class FormComponent implements OnInit {
  LeaveTypeArr = [
    'Casual Leave',
    'Sick Leave',
    'Paid Leave',
    'Maternity Leave',
    'Paternity Leave',
    'Half Day Leave',
    'Work From Home',
  ];

  defaultLeaveType = 'Casual Leave';

  @ViewChild('empLeaveForm')empLeaveForm!: NgForm;

  constructor(private _snackbar : SnackbarService) {}

    minDate: string = '';

ngOnInit() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  this.minDate = tomorrow.toISOString().split('T')[0];
}
onempLeaveForm(){

  if(this.empLeaveForm.invalid){
    this.empLeaveForm.form.markAllAsTouched()
    return
  }
  else{

    this._snackbar.openSnackbar(`APPLIED FOR LEAVE SUCCESSFULLY..!`),
    this.empLeaveForm.reset()

  }

}
}
