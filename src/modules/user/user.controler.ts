import { Request, Response } from 'express';

import { userService } from './user.service';


const creatUser = async (req: Request, res: Response) => {
  const { name, email,password } = req.body;

  try {

    const result = await userService.creatUser

    (req.body);
    return res.status(201).json({ // 201 Created ব্যবহার করা ভালো
      success: true,
      message: "Data inserted successfully",
      data: result.rows[0]
    });

  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message            
    });
  }
}
 const getUser = async (req:Request, res:Response) => {
  try {
    const result = await userService.getUser() ;

    res.status(200).json({
      success: true,
      message: " User returived successfuly ",
      data: result.rows
    })
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      datails: err
    })
  }
}


const getSingelUser =  async (req: Request, res: Response) => {
  try {
    const result =  await userService.getSingelUser(req.params.id );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "USER NOT FOUND",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "User fetched successfully",
        data: result.rows[0],
      });
    }

  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const userUpdate = async (req: Request, res: Response) => {

  const { name, email } = req.body;
  try {
    const result = await userService.userUpdate(name, email, req.params.id !);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "USER NOT FOUND",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "User Updated successfully",
        data: result.rows[0],
      });
    }

  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const userDelete = async (req: Request, res: Response) => {
  try {
    const result = await userService.userDelete(req.params.id !);

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "USER NOT FOUND",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "User deleted successfully",
        data: result.rows[0]
      });
    }

  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

export const userContoller = {
  creatUser,
  getUser,
getSingelUser,
userUpdate,
userDelete,
 
}