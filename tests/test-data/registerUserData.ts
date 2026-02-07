export type userdata = {
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  mobile: string;
  dob: string;
  subjects: string;
  hobbies: string[];
  picturePath: string;
  address: string;
  state: string;
  city: string;
};

export const validUser : userdata = {

  firstName: 'Nikunj',
  lastName: 'Patel',
  email: 'nikunj@test.com',
  gender: 'Male',
  mobile: '9999999999',
  dob: '10 May 1998',
  subjects: 'Maths',
  hobbies: ['Sports'],
  picturePath: 'tests/test-data/sample.png',
  address: 'Ahmedabad, India',
  state: 'NCR',
  city: 'Delhi'

}

export const invalidUser : userdata = {

  firstName: '',
  lastName: '',
  email: 'nikunjtestcom',
  gender: 'Male',
  mobile: '9999',
  dob: '',
  subjects: '',
  hobbies: ['Sports'],
  picturePath: 'tests/test-data/sample.png',
  address: 'Ahmedabad, India',
  state: 'NCR',
  city: 'Delhi'
}