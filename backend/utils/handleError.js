export default function handleError(err, res, status){
    res.status(status).json({success:false, error: err})
    console.log(err)
}