import { Module } from '@nestjs/common';
import { ToDoController } from './toDo.controller';
import { ToDoService } from './todo.service';
@Module({
  imports: [],
  controllers: [ToDoController],
  providers: [ToDoService],
  exports: [ToDoService],
})
export class ToDoModule {}
