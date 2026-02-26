import { Injectable, NotFoundException } from '@nestjs/common';
import { Car, createCar } from 'src/models/car.model';

@Injectable()
export class CarsService {
    private cars : Car[] = 
                    [
                {
                    id: 1,
                    name: "Toyota",
                    model: 2025
                },
                {
                    id: 2,
                    name: "Mazda",
                    model: 2025
                },
                {
                    id: 3,
                    name: "Tesla",
                    model: 2025
                }
            ];


            findAllCars(){
                return this.cars
            }

            getCarByID(id: number) :Car{
                const car = this.cars.find(car => car.id === id);
                if(!car) throw new NotFoundException(`Car with id: ${id} doesnrt exist`)
                return car;
            }

            createCar(car : createCar) : Car {
                const ids = this.cars.map(c=>c.id);
                const nextId = Math.max(...ids)+1 
                const newCar : Car = {
                    id : nextId,
                    name: car.name,
                    model: car.model
                };
                this.cars.push(newCar);
                return newCar
            }

        UpdateCarById(id: number, car: Car): Car {
            const index = this.cars.findIndex(c => c.id === id);
            if (index === -1) throw new NotFoundException(`Car with id ${id} doesnt exist`);
            this.cars[index] = car;
            return car;
        }

        deleteCar(id: number): void {
            const index = this.cars.findIndex(c => c.id === id);
            if (index === -1) throw new NotFoundException(`Car with id ${id} doesnt exist`);
            this.cars.splice(index, 1);
        }

    }