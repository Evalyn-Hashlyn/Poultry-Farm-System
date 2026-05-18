const FarmSchema = new mongoose.Schema({
    name: String,
    location: String,
    owner: mongoose.Schema.Types.ObjectId,
    farm: { type: mongoose.Schema.Types.ObjectId, ref: 'Farm' }
});