import {faker} from '@faker-js/faker';

export type signUpData = {

    name: string;
    email: string;
}

export type accountInformation = {

    gender: string;
    password: string;
    day: string;
    month: string;
    year: string;
    firstName: string;
    lastName: string;
    company: string;
    address: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;

}

export const validSignUpData: signUpData = {

    name: faker.person.fullName(),
    email: faker.internet.email({provider: 'test.com'}),
}



export const validAccountInformation: accountInformation={

    gender: 'Mr.',
    password: faker.internet.password({length: 10}),
    day: faker.number.int({min: 1, max:28}).toString(),
    month: faker.number.int({min: 1, max:12}).toString(),
    year: faker.number.int({min: 1980, max:2002}).toString(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    company: faker.company.name(),
    address: faker.location.streetAddress(),
    country: 'India',
    state: 'Guj',
    city: 'Surat',
    zipcode: '323243',
    mobileNumber: '1266653325',
}