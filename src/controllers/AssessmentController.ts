import { JsonController, Get, Post, Put, Delete, Param, Body } from "routing-controllers";
import { Assessment, Child } from "../database/models";

@JsonController("/assessments")
export class AssessmentController {

  @Get("/")
  getAll() {
    return Assessment.findAll({ include: ["child"] });
  }

  @Get("/:id")
  getOne(@Param("id") id: number) {
    return Assessment.findByPk(id, { include: ["child"] });
  }

  @Post("/")
  create(@Body() body: any) {
    return Assessment.create(body);
  }

  @Put("/:id")
  async update(@Param("id") id: number, @Body() body: any) {
    await Assessment.update(body, { where: { id } });
    return Assessment.findByPk(id);
  }

  @Delete("/:id")
  async delete(@Param("id") id: number) {
    await Assessment.destroy({ where: { id } });
    return { message: "Assessment deleted" };
  }
}
