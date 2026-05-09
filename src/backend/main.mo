import Time "mo:core/Time";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {

  public type BookingInquiry = {
    id : Nat;
    firstName : Text;
    lastName : Text;
    email : Text;
    phone : Text;
    service : Text;
    date : Text;
    message : Text;
    timestamp : Int;
  };

  let inquiries = List.empty<BookingInquiry>();
  var nextId : Nat = 1;

  public func submitInquiry(
    firstName : Text,
    lastName : Text,
    email : Text,
    phone : Text,
    service : Text,
    date : Text,
    message : Text
  ) : async Nat {
    if (
      firstName == "" or lastName == "" or email == "" or
      phone == "" or service == "" or date == ""
    ) {
      Runtime.trap("All required fields must be non-empty");
    };

    let id = nextId;
    let inquiry : BookingInquiry = {
      id;
      firstName;
      lastName;
      email;
      phone;
      service;
      date;
      message;
      timestamp = Time.now();
    };

    inquiries.add(inquiry);
    nextId += 1;
    id;
  };

  public query func getInquiries() : async [BookingInquiry] {
    inquiries.toArray();
  };

};
