import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { CarsService } from './cars.service';
import { UppercasePipe } from 'src/pipes/uppercase/uppercase.pipe';
import type { Car } from 'src/models/car.model';

@Controller('cars')
export class CarsController {

    constructor(private readonly carsService:CarsService){}
    @Get()
        getAllCars(){
           return this.carsService.findAllCars();
        }

    @Get(':id')
    getCarsById( @Param('id', ParseIntPipe) id : number){
        const car = this.carsService.getCarByID(id);
        return car
    }

    @Post()
    createCar(@Body()body : Car){
        const result = this.carsService.createCar(body);
        return result
    }

    @Put(':id')
    UpdateCar(@Param('id', ParseIntPipe) id: number, @Body()body : Car){
        const result = this.carsService.UpdateCarById(id, body);
        return result
    }

    @Delete(':id')
    DeleteCar( @Param('id', ParseIntPipe) id : number){
        const car = this.carsService.deleteCar(id)
    }



    @Get('id/model')
        getModelByCarId(
            @Param('id', ParseIntPipe) id : number,
            @Param('model', UppercasePipe) model : string
        ){
            return model;
        }
    }
