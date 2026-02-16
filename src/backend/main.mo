import Array "mo:core/Array";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import Migration "migration";

(with migration = Migration.run)
actor {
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

  public type UserProfile = {
    name : Text;
    email : Text;
    shippingAddress : Text;
  };

  // Initialize the user system state for FCP authentication & authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  var nextProductId = 1;
  var nextOrderId = 1;

  let products = Map.empty<Nat, Product>();
  let orders = Map.empty<Nat, Order>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  var ownerPrincipal : ?Principal = null;

  // Admin Owner Setup/Check
  public query ({ caller }) func isCallerOwner() : async Bool {
    switch (ownerPrincipal) {
      case (?owner) { owner == caller };
      case (null) { false };
    };
  };

  public shared ({ caller }) func claimOwnerAdmin() : async () {
    switch (ownerPrincipal) {
      case (?_) { Runtime.trap("Owner already set!") };
      case (null) {
        ownerPrincipal := ?caller;
      };
    };
  };

  // Product Management (Admin Only)
  func assertCallerIsOwner(caller : Principal) {
    switch (ownerPrincipal) {
      case (?owner) {
        if (owner != caller) {
          Runtime.trap("Unauthorized: Caller is not the owner principal");
        };
      };
      case (null) { Runtime.trap("Unauthorized: Owner not set") };
    };
  };

  public shared ({ caller }) func addProductAdmin(
    name : Text,
    description : Text,
    price : Nat,
  ) : async Nat {
    assertCallerIsOwner(caller);

    let product : Product = {
      id = nextProductId;
      name;
      description;
      price;
    };

    products.add(nextProductId, product);
    nextProductId += 1;
    product.id;
  };

  public shared ({ caller }) func updateProductAdmin(
    id : Nat,
    name : Text,
    description : Text,
    price : Nat,
  ) : async () {
    assertCallerIsOwner(caller);

    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?_) {
        let updatedProduct : Product = {
          id;
          name;
          description;
          price;
        };
        products.add(id, updatedProduct);
      };
    };
  };

  public shared ({ caller }) func deleteProductAdmin(id : Nat) : async () {
    assertCallerIsOwner(caller);

    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?_) {
        products.remove(id);
      };
    };
  };

  // Product Catalog Retrieval (Public)
  public query func getProduct(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  // User Profile Management (FCP Auth)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Order Management (User Only - FCP Auth)
  public shared ({ caller }) func createOrder(productsInput : [ProductInput], shippingAddress : Text, totalAmount : Nat) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create orders");
    };

    let order : Order = {
      id = nextOrderId;
      buyerPrincipal = caller;
      products = productsInput;
      shippingAddress;
      totalAmount;
    };

    orders.add(nextOrderId, order);
    nextOrderId += 1;
    order.id;
  };

  public query ({ caller }) func getOrder(id : Nat) : async Order {
    switch (orders.get(id)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) {
        // Owner can view all orders, users can only view their own
        let isOwner = switch (ownerPrincipal) {
          case (?owner) { owner == caller };
          case (null) { false };
        };
        if (caller != order.buyerPrincipal and not isOwner) {
          Runtime.trap("Unauthorized: Can only view your own orders");
        };
        order;
      };
    };
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    assertCallerIsOwner(caller);
    orders.values().toArray();
  };
};
