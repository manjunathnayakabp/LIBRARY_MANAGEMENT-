import User from '../models/User.js';

export const searchMembers = async (req, res) => {
  try {
    const { query } = req.query;

    const members = await User.find({
      role: 'STUDENT',
      is_active: true,
      $or: [
        { first_name: { $regex: query, $options: 'i' } },
        { last_name: { $regex: query, $options: 'i' } },
        { username: { $regex: query, $options: 'i' } },
        { member_id: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } }
      ]
    }).select('_id username email first_name last_name member_id phone');

    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMembers = async (req, res) => {
  try {
    const members = await User.find({ role: 'STUDENT', is_active: true })
      .select('-password')
      .sort({ created_at: -1 });

    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMemberById = async (req, res) => {
  try {
    const { memberId } = req.params;

    const member = await User.findById(memberId).select('-password');
    
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }

    res.json(member);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
