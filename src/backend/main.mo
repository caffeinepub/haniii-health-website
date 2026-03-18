import Array "mo:core/Array";

actor {
  type Message = {
    id : Nat;
    text : Text;
    translation : Text;
  };

  type Dua = {
    id : Nat;
    arabicText : Text;
    urduTranslation : Text;
    reference : Text;
  };

  let messages : [Message] = [
    {
      id = 1;
      text = "خوش آمدید";
      translation = "Welcome";
    },
    {
      id = 2;
      text = "اللہ آپ کا بھلا کرے";
      translation = "May Allah bless you";
    },
  ];

  let duas : [Dua] = [
    {
      id = 1;
      arabicText = "رَبِّ زِدْنِی عِلْمًا";
      urduTranslation = "اے میرے رب! مجھے علم میں اضافہ عطا فرما";
      reference = "Surah Taha 20:114";
    },
    {
      id = 2;
      arabicText = "اللّٰهُمَّ اشْفِ مَرْضَانَا";
      urduTranslation = "اے اللہ! ہمارے مریضوں کو شفا دے";
      reference = "Prophet's Saying ﷺ";
    },
  ];

  public query ({ caller }) func getMessages() : async [Message] {
    messages;
  };

  public query ({ caller }) func getDuas() : async [Dua] {
    duas;
  };
};
