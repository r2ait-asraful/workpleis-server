// import { asyncHandler } from "../../utils/asyncHandler.js";
// import { sendResponse } from "../../utils/sendResponse";
// import { messageServices } from "./message.services.js";



// const sendMessageController =  asyncHandler(async(req,res)=>{
//     const userId = req.user.id;
//     const conversationId = req.params.id;
//     const {content,mediaUrl} = req.body;

//     const data = await messageServices.createMessageService(conversationId,userId,content,mediaUrl);

//       sendResponse(res,{
//                     statusCode : 201,
//                     success : true,
//                     message : 'Send message',
//                     data: data
//                 });

// });


// const markAsReadMessageController =  asyncHandler(async(req,res)=>{
//     const userId = req.user.id;
//     const conversationId = req.params.id; 

//     const data = await messageServices.markReadMessageService(conversationId,userId);

//       sendResponse(res,{
//                     statusCode : 200,
//                     success : true,
//                     message : 'Message read',
//                     data: data
//                 });

// });


// export const messageControllers = {
//     sendMessageController,
//     markAsReadMessageController   
// }
