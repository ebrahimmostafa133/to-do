import { Injectable, NotFoundException } from '@nestjs/common';
import { ToDo } from './toDo.interface';
@Injectable()
export class ToDoService {
  private toDos: ToDo[] = [];

  getAllToDos(): ToDo[] {
    return this.toDos;
  }

  addToDo(newToDo: ToDo): ToDo {
    if (this.toDos.length > 0) {
      newToDo.id = this.toDos[this.toDos.length - 1].id + 1;
    } else {
      newToDo.id = 1;
    }
    this.toDos.push(newToDo);
    return newToDo;
  }

  getToDo(id: number): ToDo {
    const toDo = this.toDos.find((item) => item.id === id);

    if (!toDo) {
      throw new NotFoundException('To-Do not found');
    }

    return toDo;
  }

  updateToDo(id: number, updatedToDo: Partial<ToDo>): ToDo | string {
    const toDoIndex = this.toDos.findIndex((item) => item.id === id);

    if (toDoIndex === -1) {
      throw new NotFoundException('To-Do not found');
    }

    this.toDos[toDoIndex] = { ...this.toDos[toDoIndex], ...updatedToDo };
    return this.toDos[toDoIndex];
  }

  deleteToDo(id: number): string {
    const initialLength = this.toDos.length;
    this.toDos = this.toDos.filter((item) => item.id !== id);

    if (this.toDos.length === initialLength) {
      throw new NotFoundException('To-Do not found');
    }

    return 'To-Do deleted successfully';
  }
}
