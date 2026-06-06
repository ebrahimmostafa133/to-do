import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ToDoService } from './todo.service';
import type { ToDo } from './toDo.interface';
@Controller('to-do')
export class ToDoController {
  constructor(private readonly toDoService: ToDoService) {}
  @Get()
  getAllToDos(): ToDo[] {
    return this.toDoService.getAllToDos();
  }

  @Get(':id')
  getToDoById(@Param('id', ParseIntPipe) id: number): ToDo | string {
    return this.toDoService.getToDo(id);
  }

  @Post()
  addToDo(@Body() newToDo: ToDo): ToDo {
    return this.toDoService.addToDo(newToDo);
  }

  @Patch(':id')
  updateToDo(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatedToDo: Partial<ToDo>,
  ): ToDo | string {
    return this.toDoService.updateToDo(id, updatedToDo);
  }

  @Delete(':id')
  deleteToDo(@Param('id', ParseIntPipe) id: number): string {
    return this.toDoService.deleteToDo(id);
  }
}
