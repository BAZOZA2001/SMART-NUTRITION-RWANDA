import { ProvinceController } from "../../controllers/ProvinceController";
import { Province } from "../../database/models/Province";

jest.mock("../../src/database/models");

describe("ProvinceController - Unit Tests", () => {
  it("should return all provinces", async () => {
    const mockData = [{ id: 1, provinceName: "Kigali" }];
    (Province.findAll as jest.Mock).mockResolvedValue(mockData);

    const result = await ProvinceController.getAll({} as any, {} as any);
    expect(result).toEqual(mockData);
  });
});
