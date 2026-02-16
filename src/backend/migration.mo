import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";

module {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
  };

  type ProductInput = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
  };

  type Order = {
    id : Nat;
    buyerPrincipal : Principal;
    products : [ProductInput];
    shippingAddress : Text;
    totalAmount : Nat;
  };

  type UserProfile = {
    name : Text;
    email : Text;
    shippingAddress : Text;
  };

  // Password state for admin authentication
  type AdminPassword = {
    password : Text;
    lastUpdated : Int;
  };

  type OldActor = {
    nextProductId : Nat;
    nextOrderId : Nat;
    products : Map.Map<Nat, Product>;
    orders : Map.Map<Nat, Order>;
    userProfiles : Map.Map<Principal, UserProfile>;
    adminPasswords : Map.Map<Text, AdminPassword>;
    ownerPrincipal : ?Principal;
  };

  type NewActor = {
    nextProductId : Nat;
    nextOrderId : Nat;
    products : Map.Map<Nat, Product>;
    orders : Map.Map<Nat, Order>;
    userProfiles : Map.Map<Principal, UserProfile>;
    ownerPrincipal : ?Principal;
  };

  // Migration function
  public func run(old : OldActor) : NewActor {
    let newProducts = old.products.map<Nat, Product, Product>(func(_id, product) { product });
    { old with products = newProducts };
  };
};
