import { Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';


export class Car{
    _id!: string;
    make!: string;
    model!: string;
    engine!: string;
    power!: number;
    year!: number;
    price!: number;
    mileage!: number;
    fuel!: string;
    transmission!: string;
    image!: string;
}

@Service()
export class CarData{
    private http = inject(HttpClient);

    private apiBaseURL = '/api';

    public async getCars(search: string = ' '): Promise<Car[]> {
        const url = `${this.apiBaseURL}/content`;

        let params = new HttpParams();

        if(search.trim()){
            params = params.set('search', search.trim());
        }


        return firstValueFrom(this.http.get<Car[]>(url,{params}));
    }
    
    
}


